/* greeting-card renderer, bundled with three.js 0.185.1 (MIT, https://threejs.org; see licenses/three.js-LICENSE.txt) */
(()=>{var Bs=1280;function $c(i){let t=Math.round(Number(i));Number.isFinite(t)&&t>=320&&(Bs=t)}var Af=[{key:"original",name:"As it is"},{key:"portrait",name:"Portrait",aspect:5/7},{key:"square",name:"Square",aspect:1},{key:"landscape",name:"Landscape",aspect:7/5}];var ks=[{key:"gold",name:"Gold",ink:[214,170,92],tint:[1,.72,.3]},{key:"silver",name:"Silver",ink:[200,203,210],tint:[.88,.9,.97]},{key:"rose",name:"Rose gold",ink:[226,162,142],tint:[1,.7,.58]},{key:"copper",name:"Copper",ink:[200,122,80],tint:[1,.58,.36]},{key:"pink",name:"Pink",ink:[228,128,168],tint:[1,.58,.8]},{key:"holo",name:"Holographic",ink:[206,210,220],tint:[.9,.92,1],holo:!0}],nl=[{key:"white",name:"White",rgb:[245,244,241]},{key:"cream",name:"Cream",rgb:[241,233,217]},{key:"blush",name:"Blush",rgb:[236,202,198]},{key:"sage",name:"Sage",rgb:[200,212,192]},{key:"sky",name:"Sky",rgb:[200,214,230]},{key:"midnight",name:"Midnight",rgb:[42,46,64]}],el=i=>Math.min(1,Math.max(0,i)),Or=(i,t,e)=>{let n=el((e-i)/(t-i));return n*n*(3-2*n)};function Br(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function tn(i,t,e,n,s=3){let r=Float32Array.from(i),a=new Float32Array(r.length),o=1/(2*n+1);for(let l=0;l<s;l++){for(let c=0;c<e;c++){let f=c*t,d=r[f]*(n+1);for(let h=1;h<=n;h++)d+=r[f+Math.min(h,t-1)];for(let h=0;h<t;h++)a[f+h]=d*o,d+=r[f+Math.min(h+n+1,t-1)]-r[f+Math.max(h-n,0)]}for(let c=0;c<t;c++){let f=a[c]*(n+1);for(let d=1;d<=n;d++)f+=a[Math.min(d,e-1)*t+c];for(let d=0;d<e;d++)r[d*t+c]=f*o,f+=a[Math.min(d+n+1,e-1)*t+c]-a[Math.max(d-n,0)*t+c]}}return r}function kr(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length);for(let a=0;a<e;a++)for(let o=0;o<t;o++){let l=a*t+o;s[l]=n(i[o>0?l-1:l],i[l],i[o<t-1?l+1:l])}for(let a=0;a<e;a++)for(let o=0;o<t;o++){let l=a*t+o;r[l]=n(s[a>0?l-t:l],s[l],s[a<e-1?l+t:l])}return r}var tl=Float32Array.from({length:256},(i,t)=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)});function Zc(i,t,e){let n=tl[i],s=tl[t],r=tl[e],a=Math.cbrt(.4122214708*n+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*n+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*n+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}function Jc(i,t,e=null){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=n/s,a=Af.find(M=>M.key===t)?.aspect??Math.min(1.5,Math.max(.62,r)),o=a>=1?Bs:Math.round(Bs*a),l=a>=1?Math.round(Bs/a):Bs,c=r>a?s*a:n,f=r>a?s:n/a,d=(n-c)/2,h=(s-f)/2,p=(M,A)=>{let S=Br(o,l),C=S.getContext("2d",{willReadFrequently:!0});return C.fillStyle=A,C.fillRect(0,0,o,l),C.imageSmoothingQuality="high",C.drawImage(M,d,h,c,f,0,0,o,l),{c:S,data:C.getImageData(0,0,o,l).data}},{c:x,data:y}=p(i,"#ffffff"),m=new Float32Array(o*l);for(let M=0;M<m.length;M++)m[M]=(.299*y[M*4]+.587*y[M*4+1]+.114*y[M*4+2])/255;let g=null;if(e){let{data:M}=p(e,"#000000");g={foil:new Float32Array(o*l),relief:new Float32Array(o*l)};for(let A=0;A<m.length;A++)g.foil[A]=M[A*4]/255,g.relief[A]=M[A*4+2]/255}let w=o/c;return{canvas:x,w:o,h:l,px:y,lum:m,designed:g,place:([M,A,S,C])=>[(M-d)*w,(A-h)*w,S*w,C*w].map(Math.round),ground:Cf(y,o,l),cache:new Map}}function Cf(i,t,e){let n=[];for(let h=0;h<t;h+=2)n.push(h,(e-1)*t+h);for(let h=0;h<e;h+=2)n.push(h*t,h*t+t-1);let s=new Map;for(let h of n){let p=(i[h*4]>>4)*256+(i[h*4+1]>>4)*16+(i[h*4+2]>>4);s.set(p,(s.get(p)||0)+1)}let r=[...s.entries()].reduce((h,p)=>p[1]>h[1]?p:h)[0],a=[0,0,0],o=0;for(let h of n)if((i[h*4]>>4)*256+(i[h*4+1]>>4)*16+(i[h*4+2]>>4)===r){for(let p=0;p<3;p++)a[p]+=i[h*4+p];o++}let l=a.map(h=>h/o),c=n.filter(h=>Math.hypot(i[h*4]-l[0],i[h*4+1]-l[1],i[h*4+2]-l[2])<28).length,f=(.299*l[0]+.587*l[1]+.114*l[2])/255,d=Math.max(...l)-Math.min(...l);return{rgb:l,plain:c/n.length>.4&&f>.75&&d<45}}function il(i){if(!i.groundMask){let{w:t,h:e,px:n,ground:s}=i,[r,a,o]=s.rgb,l=new Float32Array(t*e),c=new Float32Array(t*e);for(let x=0;x<l.length;x++){let y=Math.hypot(n[x*4]-r,n[x*4+1]-a,n[x*4+2]-o);l[x]=1-Or(24,64,y),c[x]=1-Or(10,22,y)}let f=new Float32Array(t*e),d=[],h=x=>{!f[x]&&l[x]>.35&&(f[x]=1,d.push(x))};for(let x=0;x<t;x++)h(x),h((e-1)*t+x);for(let x=0;x<e;x++)h(x*t),h(x*t+t-1);for(;d.length;){let x=d.pop(),y=x%t;y>0&&h(x-1),y<t-1&&h(x+1),x>=t&&h(x-t),x<t*(e-1)&&h(x+t)}let p=kr(kr(f,t,e,Math.max),t,e,Math.max);for(let x=0;x<l.length;x++)l[x]=Math.max(c[x],l[x]*p[x]);i.groundMask=tn(l,t,e,1,1)}return i.groundMask}function Kc(i,t,e){let{w:n,h:s,px:r}=i,a=Math.round(t*(n-1)),o=Math.round(e*(s-1)),l=[0,0,0],c=0;for(let f=Math.max(0,o-3);f<=Math.min(s-1,o+3);f++)for(let d=Math.max(0,a-3);d<=Math.min(n-1,a+3);d++){for(let h=0;h<3;h++)l[h]+=r[(f*n+d)*4+h];c++}return l.map(f=>Math.round(f/c))}function Rf(i,t,e){let n=t==="colour"?`colour ${e}`:t;if(i.cache.has(n))return i.cache.get(n);let{w:s,h:r,lum:a,px:o}=i,l;if(t==="details"){let c=tn(a,s,r,2,2),f=tn(a,s,r,Math.max(2,Math.round(Math.max(s,r)*.009)));l=new Float32Array(a.length);for(let d=0;d<l.length;d++)l[d]=Math.max(0,f[d]-c[d])}else if(t==="darks"){l=tn(a,s,r,Math.max(2,Math.round(Math.max(s,r)*.004)),3);for(let c=0;c<l.length;c++)l[c]=1-l[c]}else{let[c,f,d]=Zc(...e);l=new Float32Array(a.length);for(let h=0;h<l.length;h++){let[p,x,y]=Zc(o[h*4],o[h*4+1],o[h*4+2]);l[h]=1-Math.hypot(p-c,x-f,y-d)}l=tn(l,s,r,1,1)}return i.cache.set(n,l),l}function Pf(i,t,e=null){let n=1e-6,s=0;for(let l=0;l<i.length;l++)e&&!e[l]||(s++,i[l]>n&&(n=i[l]));let r=new Uint32Array(2048);for(let l=0;l<i.length;l++)e&&!e[l]||r[Math.min(2047,Math.floor(Math.max(0,i[l])/n*2047))]++;let a=0,o=t*s;for(let l=2047;l>=0;l--)if(a+=r[l],a>=o)return{at:l/2047*n,top:n};return{at:0,top:n}}function If(i,t,e,n){let s=new Int32Array(t*e).fill(-1),r=[],a=[];for(let c=0;c<i.length;c++){if(i[c]<.5||s[c]>=0)continue;let f=r.length,d=0;for(s[c]=f,a.push(c);a.length;){let h=a.pop();d++;let p=h%t,x=(h-p)/t;for(let y=-1;y<=1;y++)for(let m=-1;m<=1;m++){let g=p+m,w=x+y;if(g<0||w<0||g>=t||w>=e)continue;let P=w*t+g;s[P]<0&&i[P]>=.5&&(s[P]=f,a.push(P))}}r.push(d)}let o=new Uint8Array(t*e);for(let c=0;c<o.length;c++){if(s[c]<0||r[s[c]]<n)continue;let f=c%t,d=(c-f)/t;for(let h=-2;h<=2;h++)for(let p=-2;p<=2;p++){let x=f+p,y=d+h;x>=0&&y>=0&&x<t&&y<e&&(o[y*t+x]=1)}}let l=new Float32Array(i.length);for(let c=0;c<l.length;c++)l[c]=o[c]?i[c]:0;return l}function Lf(i,t,e){let n=new Uint8Array(i*t);for(let[s,r,a,o]of e){let l=Math.max(0,Math.round(s)),c=Math.max(0,Math.round(r)),f=Math.min(i,Math.round(s+a)),d=Math.min(t,Math.round(r+o));for(let h=c;h<d;h++)n.fill(1,h*i+l,h*i+Math.max(l,f))}return n}function Df(i,t){let n=Br(i,t).getContext("2d",{willReadFrequently:!0}),s=Math.min(i,t),r=s*.045,a=s*.0075;n.strokeStyle="#ffffff",n.lineWidth=a,n.strokeRect(r,r,i-2*r,t-2*r),n.lineWidth=a*.4;let o=r+a*2.4;n.strokeRect(o,o,i-2*o,t-2*o);let l=n.getImageData(0,0,i,t).data,c=new Float32Array(i*t);for(let f=0;f<c.length;f++)c[f]=l[f*4+3]/255;return c}function Qc(i,{mode:t,amount:e,pick:n,border:s,area:r}){let{w:a,h:o}=i,l=r?.length?Lf(a,o,r):null,c;if(t==="designed"&&i.designed)c=Float32Array.from(i.designed.foil);else if(t==="colour"&&!n)c=new Float32Array(a*o);else{let h=Rf(i,t,n);if(c=new Float32Array(h.length),t==="colour"){let p=1-(.03+e*.32);for(let x=0;x<h.length;x++)c[x]=l&&!l[x]?0:Or(p-.025,p+.025,h[x])}else{let{at:p,top:x}=Pf(h,e,l),y=t==="details"?.07*Math.max(0,1-e/.4):0,m=Math.max(p,x*.03,y),g=m*.04+x*.002;for(let w=0;w<h.length;w++)c[w]=l&&!l[w]?0:Or(m-g,m+g,h[w])}c=kr(kr(c,a,o,Math.min),a,o,Math.max),c=If(c,a,o,a*o*12e-5),c=tn(c,a,o,1,1)}let f=s?Df(a,o):null;if(f)for(let h=0;h<c.length;h++)c[h]=Math.max(c[h],f[h]);let d=t==="designed"?i.designed:null;return{foil:c,rim:f,designed:d}}function jc(i,{foil:t,rim:e,designed:n},s,r){let{w:a,h:o,px:l,lum:c,ground:f}=i,d=r&&f.plain?il(i):null,h=(.299*f.rgb[0]+.587*f.rgb[1]+.114*f.rgb[2])/255,p=tn(t,a,o,1,3),x=tn(c,a,o,2,2),y=e?tn(e,a,o,1,3):null,m=n&&s.key==="gold",g=0,w=0;for(let L=0;L<t.length;L++)g+=t[L]*c[L],w+=t[L];let P=w>0?g/w:.5,M=Br(a,o),A=Br(a,o),S=new ImageData(a,o),C=new ImageData(a,o),[_,T,k]=s.ink;for(let L=0;L<o;L++)for(let I=0;I<a;I++){let z=L*a+I,Y=z*4,V=t[z],K=c[z],$=K-x[z],it=Math.min(1.25,Math.max(.45,1+.7*(K-P))),st=_*it,ft=T*it,vt=k*it;if(s.holo){let ut=6.2831853*(I/a*.9+L/o*.55);st*=.82+.3*Math.cos(ut),ft*=.82+.3*Math.cos(ut-2.07),vt*=.82+.3*Math.cos(ut-4.15)}let bt=l[Y],Qt=l[Y+1],ie=l[Y+2];if(d){let ut=d[z]*(1-V),ht=K/h;bt+=(r[0]*ht-bt)*ut,Qt+=(r[1]*ht-Qt)*ut,ie+=(r[2]*ht-ie)*ut}let jt=m?e?e[z]:0:V;S.data[Y]=bt+(st-bt)*jt,S.data[Y+1]=Qt+(ft-Qt)*jt,S.data[Y+2]=ie+(vt-ie)*jt,S.data[Y+3]=255;let et;n?et=Math.max(n.relief[z],y?el(.51*y[z]+.08):0):et=el((.6*p[z]+.5*$*V)*.85+.08),C.data[Y]=V*255,C.data[Y+1]=s.holo?V*215:0,C.data[Y+2]=et*255,C.data[Y+3]=255}return M.getContext("2d").putImageData(S,0,0),A.getContext("2d").putImageData(C,0,0),{print:M,fx:A}}var Nf=i=>Math.min(1,Math.max(0,i)),zs=(i,t,e)=>{let n=Nf((e-i)/(t-i));return n*n*(3-2*n)};function sl([i,t,e,n],s,r){return[Math.max(0,Math.floor(i)),Math.max(0,Math.floor(t)),Math.min(s,Math.ceil(i+e)),Math.min(r,Math.ceil(t+n))]}function Uf(i){let t=Float32Array.from(i).sort();return t.length?t[t.length>>1]:0}function Ff(i,t,e){let{w:n,h:s,px:r}=t,[a,o,l,c]=sl(e,n,s);if(l-a<3||c-o<3)return;let f=[[],[],[]];for(let y=a;y<l;y++)for(let m of[o,o+1,c-2,c-1])for(let g=0;g<3;g++)f[g].push(r[(m*n+y)*4+g]);for(let y=o;y<c;y++)for(let m of[a,a+1,l-2,l-1])for(let g=0;g<3;g++)f[g].push(r[(y*n+m)*4+g]);let d=f.map(Uf),h=l-a,p=c-o,x=new Float32Array(h*p);for(let y=o;y<c;y++)for(let m=a;m<l;m++){let g=(y*n+m)*4,w=Math.hypot(r[g]-d[0],r[g+1]-d[1],r[g+2]-d[2]);x[(y-o)*h+(m-a)]=zs(26,62,w)}x=tn(x,h,p,1,1);for(let y=o;y<c;y++)for(let m=a;m<l;m++){let g=y*n+m;i[g]=Math.max(i[g],x[(y-o)*h+(m-a)])}}function Of(i,t,e){let{w:n,h:s,lum:r}=t,a=e.emitBox,o=e.emitR??(e.r??20)*1.4,[l,c]=e.at,[f,d,h,p]=sl(a??[l-o,c-o,2*o,2*o],n,s);for(let x=d;x<p;x++)for(let y=f;y<h;y++){let m=x*n+y,g=a?1:zs(o,o*.55,Math.hypot(y-l,x-c));i[m]=Math.max(i[m],zs(.55,.82,r[m])*g)}}function Bf(i,t,e,n){let{w:s,h:r,lum:a}=t,[o,l,c,f]=sl(e,s,r),d=6;for(let h=l;h<f;h++)for(let p=o;p<c;p++){let x=h*s+p,y=Math.min(p-o,c-1-p,h-l,f-1-h),m=n?zs(.62,.38,a[x]):1;i[x]=Math.max(i[x],zs(0,d,y)*m)}}function kf(i){if(i.tip){let[r,a]=i.pivot,[o,l]=i.tip,c=i.width;return[Math.min(r,o)-c,Math.min(a,l)-c,Math.abs(o-r)+2*c,Math.abs(l-a)+2*c]}let[t,e,n,s]=i.area;return[t-n,e-s,2*n,2*s]}function th(i,t){let{w:e,h:n}=i,s=new Float32Array(e*n),r=new Float32Array(e*n),a=new Float32Array(e*n),o=[...(t.lifted||[]).map(d=>d.box),...t.cutouts||[],...Object.values(t.movers||{}).filter(d=>d.cut).map(kf),...t.leaves?[t.leaves.box]:[],...t.smoke?[t.smoke.box]:[]];for(let d of o)Ff(s,i,d);for(let d of t.glows||[])(d.emit??1)>0&&Of(r,i,d);for(let d of t.snowfall?.areas||[])Bf(a,i,d,t.snowfall.darkOnly!==!1);let l=document.createElement("canvas");l.width=e,l.height=n;let c=l.getContext("2d"),f=c.createImageData(e,n);for(let d=0;d<s.length;d++)f.data[d*4]=s[d]*255,f.data[d*4+1]=r[d]*255,f.data[d*4+2]=a[d]*255,f.data[d*4+3]=255;return c.putImageData(f,0,0),l}var zf=i=>Math.min(1,Math.max(0,i)),Vf=(i,t,e)=>{let n=zf((e-i)/(t-i));return n*n*(3-2*n)};function eh(i,t=null){let{w:e,h:n,lum:s,ground:r}=i,a=r.plain?il(i):null,o=new Float32Array(s.length);for(let p=0;p<s.length;p++)o[p]=s[p]*s[p];let l=tn(s,e,n,3,2),c=tn(o,e,n,3,2),f=document.createElement("canvas");f.width=e,f.height=n;let d=f.getContext("2d"),h=d.createImageData(e,n);for(let p=0;p<s.length;p++){let x=a?1-a[p]:1,y=Math.sqrt(Math.max(c[p]-l[p]*l[p],0)),m=t?t[p]:0,g=x*(.5+.5*Vf(.02,.07,y))*(1-m);h.data[p*4]=m*255,h.data[p*4+1]=g*255,h.data[p*4+2]=(.4+.6*x)*255,h.data[p*4+3]=255}return d.putImageData(h,0,0),f}var wh=0,Ul=1,Th=2;var ur=1,Eh=2,_s=3,Jn=0,Je=1,hn=2,xn=0,Ni=1,zi=2,Fl=3,Ol=4,Ah=5;var ci=100,Ch=101,Rh=102,Ph=103,Ih=104,Lh=200,Dh=201,Nh=202,Uh=203,la=204,ca=205,Fh=206,Oh=207,Bh=208,kh=209,zh=210,Vh=211,Gh=212,Hh=213,Wh=214,ha=0,ua=1,fa=2,Ui=3,da=4,pa=5,ma=6,ga=7,Bl=0,Xh=1,qh=2,un=0,fr=1,dr=2,pr=3,mr=4,gr=5,xr=6,_r=7;var kl=300,xi=301,Vi=302,za=303,Va=304,vr=306,xa=1e3,Dn=1001,_a=1002,Ue=1003,Yh=1004;var yr=1005;var Oe=1006,Ga=1007;var _i=1008;var fn=1009,zl=1010,Vl=1011,vs=1012,Ha=1013,En=1014,An=1015,Fe=1016,Wa=1017,Xa=1018,ys=1020,Gl=35902,Hl=35899,Wl=1021,Xl=1022,_n=1023,Nn=1026,vi=1027,ql=1028,qa=1029,yi=1030,Ya=1031;var Za=1033,Mr=33776,Sr=33777,br=33778,wr=33779,$a=35840,Ja=35841,Ka=35842,Qa=35843,ja=36196,to=37492,eo=37496,no=37488,io=37489,Tr=37490,so=37491,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,xo=37819,_o=37820,vo=37821,yo=36492,Mo=36494,So=36495,bo=36283,wo=36284,Er=36285,To=36286;var Ys=2300,va=2301,aa=2302,El=2303,Al=2400,Cl=2401,Rl=2402;var Zh=3200;var Yl=0,$h=1,Cn="",He="srgb",Zs="srgb-linear",$s="linear",fe="srgb";var Li=7680;var Pl=519,Jh=512,Kh=513,Qh=514,Eo=515,jh=516,tu=517,Ao=518,eu=519,Il=35044,Zl=35048;var $l="300 es",wn=2e3,Js=2001;function Gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=cs("canvas");return i.style.display="block",i}var nh={},hs=null;function Jl(...i){let t="THREE."+i.shift();hs?hs("log",t,...i):console.log(t,...i)}function iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=iu(i);let t="THREE."+i.shift();if(hs)hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=iu(i);let t="THREE."+i.shift();if(hs)hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in nh||(nh[t]=!0,Wt(...i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ru={[ha]:ua,[fa]:ma,[da]:ga,[Ui]:pa,[ua]:ha,[ma]:fa,[ga]:da,[pa]:Ui},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,Xs=Math.PI/180,us=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function Wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xf(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function Yf(i,t=1){return t-Math.abs(Kl(i,t*2)-t)}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kf(i,t){return i+Math.random()*(t-i)}function Qf(i){return i*(.5-Math.random())}function jf(i){i!==void 0&&(ih=i);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function td(i){return i*Xs}function ed(i){return i*us}function nd(i){return(i&i-1)===0&&i!==0}function id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*f,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ql={DEG2RAD:Xs,RAD2DEG:us,generateUUID:Ms,clamp:ce,euclideanModulo:Kl,mapLinear:Wf,inverseLerp:Xf,lerp:qs,damp:qf,pingpong:Yf,smoothstep:Zf,smootherstep:$f,randInt:Jf,randFloat:Kf,randFloatSpread:Qf,seededRandom:jf,degToRad:td,radToDeg:ed,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:Ze,denormalize:os},ic=class ic{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ic.prototype.isVector2=!0;var Gt=ic,Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==p||f!==x){let m=l*h+c*p+f*x+d*y;m<0&&(h=-h,p=-p,x=-x,y=-y,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),P=Math.sin(w);g=Math.sin(g*w)/P,o=Math.sin(o*w)/P,l=l*g+h*o,c=c*g+p*o,f=f*g+x*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+p*o,f=f*g+x*o,d=d*g+y*o;let w=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=w,c*=w,f*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+f*d+l*p-c*h,t[e+1]=l*x+f*h+c*d-o*p,t[e+2]=c*x+f*p+o*h-l*d,t[e+3]=f*x-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d-h*p*x;break;case"YXZ":this._x=h*f*d+c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d+h*p*x;break;case"ZXY":this._x=h*f*d-c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d-h*p*x;break;case"ZYX":this._x=h*f*d-c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d+h*p*x;break;case"YZX":this._x=h*f*d+c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d-h*p*x;break;case"XZY":this._x=h*f*d-c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d+h*p*x;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sc=class sc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sc.prototype.isVector3=!0;var X=sc,rl=new X,sh=new Fn,rc=class rc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],p=n[5],x=n[8],y=s[0],m=s[3],g=s[6],w=s[1],P=s[4],M=s[7],A=s[2],S=s[5],C=s[8];return r[0]=a*y+o*w+l*A,r[3]=a*m+o*P+l*S,r[6]=a*g+o*M+l*C,r[1]=c*y+f*w+d*A,r[4]=c*m+f*P+d*S,r[7]=c*g+f*M+d*C,r[2]=h*y+p*w+x*A,r[5]=h*m+p*P+x*S,r[8]=h*g+p*M+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,p=c*r-a*l,x=e*d+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*c-f*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rc.prototype.isMatrix3=!0;var Kt=rc,al=new Kt,rh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Di("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Di("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var oe=ad();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=cs("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var ld=0,ll=new X,Xe=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Oe,a=_i,o=_n,l=fn,c=i.DEFAULT_ANISOTROPY,f=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ms(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=kl;Xe.DEFAULT_ANISOTROPY=1;var ac=class ac{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,M=(p+1)/2,A=(g+1)/2,S=(f+h)/4,C=(d+y)/4,_=(x+m)/4;return P>M&&P>A?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=C/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(d-y)*(d-y)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(d-y)/w,this.z=(h-f)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ac.prototype.isVector4=!0;var pe=ac,Ma=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Xe(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ka=class ka{constructor(t,e,n,s,r,a,o,l,c,f,d,h,p,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,h,p,x,y,m)}set(t,e,n,s,r,a,o,l,c,f,d,h,p,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=p,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,p=a*d,x=o*f,y=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,p=l*d,x=c*f,y=c*d;e[0]=h+y*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=p*o-x,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,p=l*d,x=c*f,y=c*d;e[0]=h-y*o,e[4]=-a*d,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*f,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,p=a*d,x=o*f,y=o*d;e[0]=l*f,e[4]=x*c-p,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*f,e[4]=y-h*d,e[8]=x*d+p,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*d+x,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+y,e[5]=a*f,e[9]=p*d-x,e[2]=x*d-p,e[6]=o*f,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ni.crossVectors(n,an),ni.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ni.crossVectors(n,an)),ni.normalize(),zr.crossVectors(an,ni),s[0]=ni.x,s[4]=zr.x,s[8]=an.x,s[1]=ni.y,s[5]=zr.y,s[9]=an.y,s[2]=ni.z,s[6]=zr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],p=n[13],x=n[2],y=n[6],m=n[10],g=n[14],w=n[3],P=n[7],M=n[11],A=n[15],S=s[0],C=s[4],_=s[8],T=s[12],k=s[1],L=s[5],I=s[9],z=s[13],Y=s[2],V=s[6],K=s[10],$=s[14],it=s[3],st=s[7],ft=s[11],vt=s[15];return r[0]=a*S+o*k+l*Y+c*it,r[4]=a*C+o*L+l*V+c*st,r[8]=a*_+o*I+l*K+c*ft,r[12]=a*T+o*z+l*$+c*vt,r[1]=f*S+d*k+h*Y+p*it,r[5]=f*C+d*L+h*V+p*st,r[9]=f*_+d*I+h*K+p*ft,r[13]=f*T+d*z+h*$+p*vt,r[2]=x*S+y*k+m*Y+g*it,r[6]=x*C+y*L+m*V+g*st,r[10]=x*_+y*I+m*K+g*ft,r[14]=x*T+y*z+m*$+g*vt,r[3]=w*S+P*k+M*Y+A*it,r[7]=w*C+P*L+M*V+A*st,r[11]=w*_+P*I+M*K+A*ft,r[15]=w*T+P*z+M*$+A*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],p=t[14],x=t[3],y=t[7],m=t[11],g=t[15],w=l*p-c*h,P=o*p-c*d,M=o*h-l*d,A=a*p-c*f,S=a*h-l*f,C=a*d-o*f;return e*(y*w-m*P+g*M)-n*(x*w-m*A+g*S)+s*(x*P-y*A+g*C)-r*(x*M-y*S+m*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],p=t[11],x=t[12],y=t[13],m=t[14],g=t[15],w=e*o-n*a,P=e*l-s*a,M=e*c-r*a,A=n*l-s*o,S=n*c-r*o,C=s*c-r*l,_=f*y-d*x,T=f*m-h*x,k=f*g-p*x,L=d*m-h*y,I=d*g-p*y,z=h*g-p*m,Y=w*z-P*I+M*L+A*k-S*T+C*_;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/Y;return t[0]=(o*z-l*I+c*L)*V,t[1]=(s*I-n*z-r*L)*V,t[2]=(y*C-m*S+g*A)*V,t[3]=(h*S-d*C-p*A)*V,t[4]=(l*k-a*z-c*T)*V,t[5]=(e*z-s*k+r*T)*V,t[6]=(m*M-x*C-g*P)*V,t[7]=(f*C-h*M+p*P)*V,t[8]=(a*I-o*k+c*_)*V,t[9]=(n*k-e*I-r*_)*V,t[10]=(x*S-y*M+g*w)*V,t[11]=(d*M-f*S-p*w)*V,t[12]=(o*T-a*L-l*_)*V,t[13]=(e*L-n*T+s*_)*V,t[14]=(y*P-x*A-m*w)*V,t[15]=(f*A-d*P+h*w)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,h=r*c,p=r*f,x=r*d,y=a*f,m=a*d,g=o*d,w=l*c,P=l*f,M=l*d,A=n.x,S=n.y,C=n.z;return s[0]=(1-(y+g))*A,s[1]=(p+M)*A,s[2]=(x-P)*A,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(h+g))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(x+P)*C,s[9]=(m-w)*C,s[10]=(1-(h+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,f=1/o,d=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=f,Mn.elements[5]*=f,Mn.elements[6]*=f,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===wn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Js)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===wn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Js)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ka.prototype.isMatrix4=!0;var Ee=ka,$i=new X,Mn=new Ee,cd=new X(0,0,0),hd=new X(1,1,1),ni=new X,zr=new X,an=new X,oh=new Ee,lh=new Fn,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,ch=new X,Ji=new Fn,Wn=new Ee,Vr=new X,Vs=new X,fd=new X,dd=new Fn,hh=new X(1,0,0),uh=new X(0,1,0),fh=new X(0,0,1),dh={type:"added"},pd={type:"removed"},Ki={type:"childadded",child:null},cl={type:"childremoved",child:null},gn=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new hi,n=new Fn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Vs,Vr,this.up):Wn.lookAt(Vr,Vs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new X(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Kl(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hl(a,r,t+1/3),this.g=hl(a,r,t),this.b=hl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return oe.workingToColorSpace(Ge.copy(this),t),Math.round(ce(Ge.r*255,0,255))*65536+Math.round(ce(Ge.g*255,0,255))*256+Math.round(ce(Ge.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=He){oe.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Gr);let n=qs(ii.h,Gr.h,e),s=qs(ii.s,Gr.s,e),r=qs(ii.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new te;te.NAMES=au;var Qs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sn=new X,Xn=new X,ul=new X,qn=new X,Qi=new X,ji=new X,ph=new X,fl=new X,dl=new X,pl=new X,ml=new pe,gl=new pe,xl=new pe,li=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Xn.subVectors(n,e),ul.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Xn),l=Sn.dot(ul),c=Xn.dot(Xn),f=Xn.dot(ul),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Xn.subVectors(t,e),Sn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ji.subVectors(r,n),fl.subVectors(t,n);let l=Qi.dot(fl),c=ji.dot(fl);if(l<=0&&c<=0)return e.copy(n);dl.subVectors(t,s);let f=Qi.dot(dl),d=ji.dot(dl);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Qi,a);pl.subVectors(t,r);let p=Qi.dot(pl),x=ji.dot(pl);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ji,o);let m=f*x-p*d;if(m<=0&&d-f>=0&&p-x>=0)return ph.subVectors(r,s),o=(d-f)/(d-f+(p-x)),e.copy(s).addScaledVector(ph,o);let g=1/(m+y+h);return a=y*g,o=h*g,e.copy(n).addScaledVector(Qi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Wr.subVectors(this.max,Gs),ts.subVectors(t.a,Gs),es.subVectors(t.b,Gs),ns.subVectors(t.c,Gs),si.subVectors(es,ts),ri.subVectors(ns,es),Ci.subVectors(ts,ns);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ci.z,Ci.y,si.z,0,-si.x,ri.z,0,-ri.x,Ci.z,0,-Ci.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ci.y,Ci.x,0];return!_l(e,ts,es,ns,Wr)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,ts,es,ns,Wr))?!1:(Xr.crossVectors(si,ri),e=[Xr.x,Xr.y,Xr.z],_l(e,ts,es,ns,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new X,new X,new X,new X,new X,new X,new X,new X],bn=new X,Hr=new ui,ts=new X,es=new X,ns=new X,si=new X,ri=new X,Ci=new X,Gs=new X,Wr=new X,Xr=new X,Ri=new X;function _l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Pe=new X,qr=new Gt,gd=0,en=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var js=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $e=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},xd=new ui,Hs=new X,vl=new X,ms=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(vl)),this.expandByPoint(Hs.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_d=0,pn=new Ee,yl=new gn,is=new X,on=new ui,Ws=new ui,Ne=new X,ln=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(on.min,Ws.min),on.expandByPoint(Ne),Ne.addVectors(on.max,Ws.max),on.expandByPoint(Ne)):(on.expandByPoint(Ws.min),on.expandByPoint(Ws.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ne.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ne.add(is)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new X,l[_]=new X;let c=new X,f=new X,d=new X,h=new Gt,p=new Gt,x=new Gt,y=new X,m=new X;function g(_,T,k){c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,k),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,k),f.sub(c),d.sub(c),p.sub(h),x.sub(h);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(y.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[_].add(y),o[T].add(y),o[k].add(y),l[_].add(m),l[T].add(m),l[k].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let _=0,T=w.length;_<T;++_){let k=w[_],L=k.start,I=k.count;for(let z=L,Y=L+I;z<Y;z+=3)g(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let P=new X,M=new X,A=new X,S=new X;function C(_){A.fromBufferAttribute(s,_),S.copy(A);let T=o[_];P.copy(T),P.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(S,T);let L=M.dot(l[_])<0?-1:1;a.setXYZW(_,P.x,P.y,P.z,L)}for(let _=0,T=w.length;_<T;++_){let k=w[_],L=k.start,I=k.count;for(let z=L,Y=L+I;z<Y;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,f=new X,d=new X;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let g=0;g<f;g++)h[x++]=c[p++]}return new en(h,f,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vd=0,Fi=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Ni,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zn=new X,Ml=new X,Yr=new X,ai=new X,Sl=new X,Zr=new X,bl=new X,Oi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ml.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=ai.dot(this.direction),l=-ai.dot(Yr),c=ai.lengthSq(),f=Math.abs(1-a*a),d,h,p,x;if(f>0)if(d=a*l-o,h=a*o-l,x=r*f,d>=0)if(h>=-x)if(h<=x){let y=1/f;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ml).addScaledVector(Yr,h),p}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){Sl.subVectors(e,t),Zr.subVectors(n,t),bl.crossVectors(Sl,Zr);let a=this.direction.dot(bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);let l=o*this.direction.dot(Zr.crossVectors(ai,Zr));if(l<0)return null;let c=o*this.direction.dot(Sl.cross(ai));if(c<0||l+c>a)return null;let f=-o*ai.dot(bl);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mh=new Ee,Pi=new Oi,$r=new ms,gh=new X,Jr=new X,Kr=new X,Qr=new X,wl=new X,jr=new X,xh=new X,ta=new X,Ae=class extends gn{constructor(t=new ln,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(wl.fromBufferAttribute(d,t),a?jr.addScaledVector(wl,f):jr.addScaledVector(wl.sub(e),f))}e.add(jr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!($r.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere($r,gh)===null||Pi.origin.distanceToSquared(gh)>(t.far-t.near)**2))&&(mh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=a[m.materialIndex],w=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,A=P;M<A;M+=3){let S=o.getX(M),C=o.getX(M+1),_=o.getX(M+2);s=ea(this,g,t,n,c,f,d,S,C,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let w=o.getX(m),P=o.getX(m+1),M=o.getX(m+2);s=ea(this,a,t,n,c,f,d,w,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let m=h[x],g=a[m.materialIndex],w=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,A=P;M<A;M+=3){let S=M,C=M+1,_=M+2;s=ea(this,g,t,n,c,f,d,S,C,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let w=m,P=m+1,M=m+2;s=ea(this,a,t,n,c,f,d,w,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yd(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Jn,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,Qr);let f=yd(i,t,e,n,Jr,Kr,Qr,xh);if(f){let d=new X;li.getBarycoord(xh,Jr,Kr,Qr,d),s&&(f.uv=li.getInterpolatedAttribute(s,o,l,c,d,new Gt)),r&&(f.uv1=li.getInterpolatedAttribute(r,o,l,c,d,new Gt)),a&&(f.normal=li.getInterpolatedAttribute(a,o,l,c,d,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};li.getNormal(Jr,Kr,Qr,h.normal),f.face=h,f.barycoord=d}return f}var ba=class extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,f=Ue,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Tl=new X,Md=new X,Sd=new Kt,mn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new ms,bd=new Gt(.5,.5),na=new X,nr=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],p=r[7],x=r[8],y=r[9],m=r[10],g=r[11],w=r[12],P=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,p-f,g-x,A-w).normalize(),s[1].setComponents(c+a,p+f,g+x,A+w).normalize(),s[2].setComponents(c+o,p+d,g+y,A+P).normalize(),s[3].setComponents(c-o,p-d,g-y,A-P).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,g-m,A-M).normalize();else if(s[4].setComponents(c-l,p-h,g-m,A-M).normalize(),e===wn)s[5].setComponents(c+l,p+h,g+m,A+M).normalize();else if(e===Js)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=bd.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends Xe{constructor(t=[],e=xi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Xe{constructor(t,e,n=En,s,r,a,o=Ue,l=Ue,c,f=Nn,d=1){if(f!==Nn&&f!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wa=class extends Qn{constructor(t,e=En,n=xi,s,r,a=Ue,o=Ue,l,c=Nn){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sr=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(y,m,g,w,P,M,A,S,C,_,T){let k=M/C,L=A/_,I=M/2,z=A/2,Y=S/2,V=C+1,K=_+1,$=0,it=0,st=new X;for(let ft=0;ft<K;ft++){let vt=ft*L-z;for(let bt=0;bt<V;bt++){let Qt=bt*k-I;st[y]=Qt*w,st[m]=vt*P,st[g]=Y,c.push(st.x,st.y,st.z),st[y]=0,st[m]=0,st[g]=S>0?1:-1,f.push(st.x,st.y,st.z),d.push(bt/C),d.push(1-ft/_),$+=1}}for(let ft=0;ft<_;ft++)for(let vt=0;vt<C;vt++){let bt=h+vt+V*ft,Qt=h+vt+V*(ft+1),ie=h+(vt+1)+V*(ft+1),jt=h+(vt+1)+V*ft;l.push(bt,Qt,jt),l.push(Qt,ie,jt),it+=6}o.addGroup(p,it,T),p+=it,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var di=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,p=[],x=[],y=[],m=[];for(let g=0;g<f;g++){let w=g*h-a;for(let P=0;P<c;P++){let M=P*d-r;x.push(M,-w,0),y.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let P=w+c*g,M=w+c*(g+1),A=w+1+c*(g+1),S=w+1+c*g;p.push(P,M,S),p.push(M,A,S)}this.setIndex(p),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_h(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var jn={clone:Gi,merge:qe},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gs=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,o=2*e-n;break;case Rl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cl:a=t,l=2*n-e;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,g=-h*m+2*h*y-h*x,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*x+1,P=(-1-p)*m+(1.5+p)*y+.5*x,M=p*m-p*y;for(let A=0;A!==o;++A)r[A]=g*a[f+A]+w*a[c+A]+P*a[l+A]+M*a[d+A];return r}},Ca=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},Ra=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let x=(n-e)/(s-e),y=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*x;return r}let h=o*2,p=t-1;for(let x=0;x!==o;++x){let y=a[c+x],m=a[l+x],g=p*h+x*2,w=d[g],P=d[g+1],M=t*h+x*2,A=f[M],S=f[M+1],C=(n-e)/(s-e),_,T,k,L,I;for(let z=0;z<8;z++){_=C*C,T=_*C,k=1-C,L=k*k,I=L*k;let V=I*e+3*L*C*w+3*k*_*A+T*s-n;if(Math.abs(V)<1e-10)break;let K=3*L*(w-e)+6*k*C*(A-w)+3*_*(s-A);if(Math.abs(K)<1e-10)break;C=C-V/K,C=Math.max(0,Math.min(1,C))}r[x]=I*y+3*L*C*P+3*k*_*S+T*m}return r}},cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case va:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case El:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[h+x]||y!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=va;var mi=class extends cn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ys;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="color";var La=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="number";var Da=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},rr=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends cn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ys;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="vector";var oa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(vh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!vh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ua=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ou=new Ua,xs=class{constructor(t){this.manager=t!==void 0?t:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=new WeakMap,Fa=class extends xs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ss.get(a);d===void 0&&(d=[],ss.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=cs("img");function l(){f(),e&&e(this);let d=ss.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}ss.delete(this),r.manager.itemEnd(t)}function c(d){f(),s&&s(d),oa.remove(`image:${t}`);let h=ss.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(d)}ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var ar=class extends xs{constructor(t){super(t)}load(t,e,n,s){let r=new Xe,a=new Fa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var sa=new X,ra=new Fn,Ln=new X,or=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(sa,ra,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new X,yh=new Gt,Mh=new Gt,We=class extends or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,yh,Mh),e.subVectors(Mh,yh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ki=class extends or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var lr=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rs=-90,as=1,Oa=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(rs,as,t,e);s.layers=this.layers,this.add(s);let r=new We(rs,as,t,e);r.layers=this.layers,this.add(r);let a=new We(rs,as,t,e);a.layers=this.layers,this.add(a);let o=new We(rs,as,t,e);o.layers=this.layers,this.add(o);let l=new We(rs,as,t,e);l.layers=this.layers,this.add(l);let c=new We(rs,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ba=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},cr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ad.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ad(){this._document.hidden===!1&&this.reset()}var tc="\\[\\]\\.:\\/",Cd=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",Rd="[^"+tc.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",ec),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),Nd=new RegExp("^"+Pd+Id+Ld+Dd+"$"),Ud=["material","materials","bones","map"],Ll=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let e=Nd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Ll;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var Sh=new Ee,hr=class{constructor(t,e,n=0,s=1/0){this.ray=new Oi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(t,e=!0,n=[]){return Dl(t,this,n,e),n.sort(bh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dl(t[s],this,n,e);return n.sort(bh),n}};function bh(i,t){return i.distance-t.distance}function Dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],t,e,!0)}}var oc=class oc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};oc.prototype.isMatrix2=!0;var Nl=oc;function nc(i,t,e,n){let s=Fd(n);switch(e){case Wl:return i*t;case ql:return i*t/s.components*s.byteLength;case qa:return i*t/s.components*s.byteLength;case yi:return i*t*2/s.components*s.byteLength;case Ya:return i*t*2/s.components*s.byteLength;case Xl:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Za:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case ja:case to:case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case Tr:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yo:case Mo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bo:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case fn:case zl:return{byteLength:1,components:1};case vs:case Vl:case Fe:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case En:case Ha:case An:return{byteLength:4,components:1};case Gl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Pu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bd(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<d.length;p++){let x=d[h],y=d[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){let y=d[p];i.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ip=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Op=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Bp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:kd,alphahash_pars_fragment:zd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:$d,beginnormal_vertex:Jd,bsdfs:Kd,iridescence_fragment:Qd,bumpmap_pars_fragment:jd,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:fp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Ip,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Ap,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Pp,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:kp,lights_fragment_end:zp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Qp,morphcolor_vertex:jp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:_m,roughnessmap_fragment:vm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Pm,tonemapping_fragment:Im,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:km,background_frag:zm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distance_vert:Ym,distance_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:_g},Et={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Bn={basic:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:qe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:qe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new te(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:qe([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:qe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:qe([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:qe([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:qe([Et.common,Et.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:qe([Et.lights,Et.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Bn.physical={uniforms:qe([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Co={r:0,b:0,g:0},vg=new Ee,Iu=new Kt;Iu.set(-1,0,0,0,1,0,0,0,1);function yg(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,f=null,d=0,h=null;function p(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){let M=w.backgroundBlurriness>0;P=t.get(P,M)}return P}function x(w){let P=!1,M=p(w);M===null?m(a,o):M&&M.isColor&&(m(M,1),P=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,P){let M=p(P);M&&(M.isCubeTexture||M.mapping===vr)?(c===void 0&&(c=new Ae(new fi(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Gi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iu),c.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,(f!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ae(new di(2,2),new ye({name:"BackgroundMaterial",uniforms:Gi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,P){w.getRGB(Co,jl(i)),e.buffers.color.setClear(Co.r,Co.g,Co.b,P,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,P=1){a.set(w),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:x,addToRenderList:y,dispose:g}}function Mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,I,z,Y,V){let K=!1,$=d(L,Y,z,I);r!==$&&(r=$,c(r.object)),K=p(L,Y,z,V),K&&x(L,Y,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(L,I,z,Y),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function d(L,I,z,Y){let V=Y.wireframe===!0,K=n[I.id];K===void 0&&(K={},n[I.id]=K);let $=L.isInstancedMesh===!0?L.id:0,it=K[$];it===void 0&&(it={},K[$]=it);let st=it[z.id];st===void 0&&(st={},it[z.id]=st);let ft=st[V];return ft===void 0&&(ft=h(l()),st[V]=ft),ft}function h(L){let I=[],z=[],Y=[];for(let V=0;V<e;V++)I[V]=0,z[V]=0,Y[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:Y,object:L,attributes:{},index:null}}function p(L,I,z,Y){let V=r.attributes,K=I.attributes,$=0,it=z.getAttributes();for(let st in it)if(it[st].location>=0){let vt=V[st],bt=K[st];if(bt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),vt===void 0||vt.attribute!==bt||bt&&vt.data!==bt.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function x(L,I,z,Y){let V={},K=I.attributes,$=0,it=z.getAttributes();for(let st in it)if(it[st].location>=0){let vt=K[st];vt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor));let bt={};bt.attribute=vt,vt&&vt.data&&(bt.data=vt.data),V[st]=bt,$++}r.attributes=V,r.attributesNum=$,r.index=Y}function y(){let L=r.newAttributes;for(let I=0,z=L.length;I<z;I++)L[I]=0}function m(L){g(L,0)}function g(L,I){let z=r.newAttributes,Y=r.enabledAttributes,V=r.attributeDivisors;z[L]=1,Y[L]===0&&(i.enableVertexAttribArray(L),Y[L]=1),V[L]!==I&&(i.vertexAttribDivisor(L,I),V[L]=I)}function w(){let L=r.newAttributes,I=r.enabledAttributes;for(let z=0,Y=I.length;z<Y;z++)I[z]!==L[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function P(L,I,z,Y,V,K,$){$===!0?i.vertexAttribIPointer(L,I,z,V,K):i.vertexAttribPointer(L,I,z,Y,V,K)}function M(L,I,z,Y){y();let V=Y.attributes,K=z.getAttributes(),$=I.defaultAttributeValues;for(let it in K){let st=K[it];if(st.location>=0){let ft=V[it];if(ft===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),ft!==void 0){let vt=ft.normalized,bt=ft.itemSize,Qt=t.get(ft);if(Qt===void 0)continue;let ie=Qt.buffer,jt=Qt.type,et=Qt.bytesPerElement,ut=jt===i.INT||jt===i.UNSIGNED_INT||ft.gpuType===Ha;if(ft.isInterleavedBufferAttribute){let ht=ft.data,Ot=ht.stride,xt=ft.offset;if(ht.isInstancedInterleavedBuffer){for(let Rt=0;Rt<st.locationSize;Rt++)g(st.location+Rt,ht.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<st.locationSize;Rt++)m(st.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Rt=0;Rt<st.locationSize;Rt++)P(st.location+Rt,bt/st.locationSize,jt,vt,Ot*et,(xt+bt/st.locationSize*Rt)*et,ut)}else{if(ft.isInstancedBufferAttribute){for(let ht=0;ht<st.locationSize;ht++)g(st.location+ht,ft.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ht=0;ht<st.locationSize;ht++)m(st.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ht=0;ht<st.locationSize;ht++)P(st.location+ht,bt/st.locationSize,jt,vt,bt*et,bt/st.locationSize*ht*et,ut)}}else if($!==void 0){let vt=$[it];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(st.location,vt);break;case 3:i.vertexAttrib3fv(st.location,vt);break;case 4:i.vertexAttrib4fv(st.location,vt);break;default:i.vertexAttrib1fv(st.location,vt)}}}}w()}function A(){T();for(let L in n){let I=n[L];for(let z in I){let Y=I[z];for(let V in Y){let K=Y[V];for(let $ in K)f(K[$].object),delete K[$];delete Y[V]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let I=n[L.id];for(let z in I){let Y=I[z];for(let V in Y){let K=Y[V];for(let $ in K)f(K[$].object),delete K[$];delete Y[V]}}delete n[L.id]}function C(L){for(let I in n){let z=n[I];for(let Y in z){let V=z[Y];if(V[L.id]===void 0)continue;let K=V[L.id];for(let $ in K)f(K[$].object),delete K[$];delete V[L.id]}}}function _(L){for(let I in n){let z=n[I],Y=L.isInstancedMesh===!0?L.id:0,V=z[Y];if(V!==void 0){for(let K in V){let $=V[K];for(let it in $)f($[it].object),delete $[it];delete V[K]}delete z[Y],Object.keys(z).length===0&&delete n[I]}}}function T(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Sg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==_n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let _=C===Fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!_)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:M,maxSamples:A,samples:S}}function wg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,p){let x=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?f(null):c();else{let w=r?0:n,P=w*4,M=g.clippingState||null;l.value=M,M=f(x,h,P,p);for(let A=0;A!==P;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,p,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=p+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,M=p;P!==y;++P,M+=4)a.copy(d[P]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Mi=4,lu=[.125,.215,.35,.446,.526,.582],Hi=20,Tg=256,Ar=new ki,cu=new te,lc=null,cc=0,hc=0,uc=!1,Eg=new X,Po=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Eg}=r;lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,t.scissorTest=!1,Ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Fe,format:_n,colorSpace:Zs,depthBuffer:!1},s=hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Rg(r,t,e),this._ggxMaterial=Cg(r,t,e)}return s}_compileMaterial(t){let e=new Ae(new ln,t);this._renderer.compile(e,Ar)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(cu),d.toneMapping=un,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new fi,new Bi({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,g=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,g=!0):(m.color.copy(cu),g=!0);for(let P=0;P<6;P++){let M=P%3;M===0?(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[P],r.y,r.z)):M===1?(l.up.set(0,0,c[P]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[P],r.z)):(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[P]));let A=this._cubeSize;Ss(s,M*A,P>2?A:0,A,A),d.setRenderTarget(s),g&&d.render(y,l),d.render(t,l)}d.toneMapping=p,d.autoClear=h,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xi||t.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ss(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ar)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),h=0+c*1.25,p=d*h,{_lodMax:x}=this,y=this._sizeLods[n],m=3*y*(n>x-Mi?n-x+Mi:0),g=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Ss(r,m,g,3*y,2*y),s.setRenderTarget(r),s.render(o,Ar),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Ss(t,m,g,3*y,2*y),s.setRenderTarget(t),s.render(o,Ar)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Xt("blur direction must be either latitudinal or longitudinal!");let f=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),y=r/x,m=isFinite(r)?1+Math.floor(f*y):Hi;m>Hi&&Wt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let g=[],w=0;for(let C=0;C<Hi;++C){let _=C/y,T=Math.exp(-_*_/2);g.push(T),C===0?w+=T:C<m&&(w+=2*T)}for(let C=0;C<g.length;C++)g[C]=g[C]/w;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:P}=this;h.dTheta.value=x,h.mipInt.value=P-n;let M=this._sizeLods[s],A=3*M*(s>P-Mi?s-P+Mi:0),S=4*(this._cubeSize-M);Ss(e,A,S,3*M,2*M),l.setRenderTarget(e),l.render(d,Ar)}};function Ag(i){let t=[],e=[],n=[],s=i,r=i-Mi+1+lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Mi?l=lu[a-i+Mi-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,x=6,y=3,m=2,g=1,w=new Float32Array(y*x*p),P=new Float32Array(m*x*p),M=new Float32Array(g*x*p);for(let S=0;S<p;S++){let C=S%3*2/3-1,_=S>2?0:-1,T=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];w.set(T,y*x*S),P.set(h,m*x*S);let k=[S,S,S,S,S,S];M.set(k,g*x*S)}let A=new ln;A.setAttribute("position",new en(w,y)),A.setAttribute("uv",new en(P,m)),A.setAttribute("faceIndex",new en(M,g)),n.push(new Ae(A,null)),s>Mi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function hu(i,t,e){let n=new Re(i,t,e);return n.texture.mapping=vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cg(i,t,e){return new ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Do(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Rg(i,t,e){let n=new Float32Array(Hi),s=new X(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Do(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function uu(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Do(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function fu(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Do(){return`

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
	`}var Io=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:xn});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Oe),new Oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Pg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===za||p===Va)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Io(x.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===za||p===Va,y=p===xi||p===Vi;if(x||y){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Po(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let w=h.image;return x&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new Po(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,p){return p===za?h.mapping=xi:p===Va&&(h.mapping=Vi),h}function l(h){let p=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,x=d.attributes.position,y=0;if(x===void 0)return;if(p!==null){let w=p.array;y=p.version;for(let P=0,M=w.length;P<M;P+=3){let A=w[P+0],S=w[P+1],C=w[P+2];h.push(A,S,S,C,C,A)}}else{let w=x.array;y=x.version;for(let P=0,M=w.length/3-1;P<M;P+=3){let A=P+0,S=P+1,C=P+2;h.push(A,S,S,C,C,A)}}let m=new(x.count>=65535?tr:js)(h,1);m.version=y;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function Dg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),e.update(h,n,p))}function f(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let y=0;for(let m=0;m<p;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),y===!0&&(P=3);let M=o.attributes.position.count*P,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*d),C=new Ks(S,M,A,d);C.type=An,C.needsUpdate=!0;let _=P*4;for(let k=0;k<d;k++){let L=m[k],I=g[k],z=w[k],Y=M*A*4*k;for(let V=0;V<L.count;V++){let K=V*_;p===!0&&(s.fromBufferAttribute(L,V),S[Y+K+0]=s.x,S[Y+K+1]=s.y,S[Y+K+2]=s.z,S[Y+K+3]=0),x===!0&&(s.fromBufferAttribute(I,V),S[Y+K+4]=s.x,S[Y+K+5]=s.y,S[Y+K+6]=s.z,S[Y+K+7]=0),y===!0&&(s.fromBufferAttribute(z,V),S[Y+K+8]=s.x,S[Y+K+9]=s.y,S[Y+K+10]=s.z,S[Y+K+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:C,size:new Gt(M,A)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Fg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Og={[fr]:"LINEAR_TONE_MAPPING",[dr]:"REINHARD_TONE_MAPPING",[pr]:"CINEON_TONE_MAPPING",[mr]:"ACES_FILMIC_TONE_MAPPING",[xr]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[gr]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,s,r){let a=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Qn(t,e):void 0}),o=new Re(t,e,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),l=new ln;l.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $e([0,2,0,0,2,0],2));let c=new gs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(l,c),d=new ki(-1,1,1,-1,0,1),h=null,p=null,x=!1,y,m=null,g=[],w=!1;this.setSize=function(P,M){a.setSize(P,M),o.setSize(P,M);for(let A=0;A<g.length;A++){let S=g[A];S.setSize&&S.setSize(P,M)}},this.setEffects=function(P){g=P,w=g.length>0&&g[0].isRenderPass===!0;let M=a.width,A=a.height;for(let S=0;S<g.length;S++){let C=g[S];C.setSize&&C.setSize(M,A)}},this.begin=function(P,M){if(x||P.toneMapping===un&&g.length===0)return!1;if(m=M,M!==null){let A=M.width,S=M.height;(a.width!==A||a.height!==S)&&this.setSize(A,S)}return w===!1&&P.setRenderTarget(a),y=P.toneMapping,P.toneMapping=un,!0},this.hasRenderPass=function(){return w},this.end=function(P,M){P.toneMapping=y,x=!0;let A=a,S=o;for(let C=0;C<g.length;C++){let _=g[C];if(_.enabled!==!1&&(_.render(P,S,A,M),_.needsSwap!==!1)){let T=A;A=S,S=T}}if(h!==P.outputColorSpace||p!==P.toneMapping){h=P.outputColorSpace,p=P.toneMapping,c.defines={},oe.getTransfer(h)===fe&&(c.defines.SRGB_TRANSFER="");let C=Og[p];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,P.setRenderTarget(m),P.render(f,d),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}var Lu=new Xe,pc=new Qn(1,1),Du=new Ks,Nu=new Sa,Uu=new ir,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Le(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Le(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Le(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pc.compareFunction=e.isReversedDepthBuffer()?Ao:Eo,r=pc):r=Lu,e.setTexture2D(t||r,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nu,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uu,s)}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Du,s)}function s0(i){switch(i){case 5126:return kg;case 35664:return zg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,t){i.uniform1fv(this.addr,t)}function a0(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function o0(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function l0(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function c0(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h0(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u0(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f0(i,t){i.uniform1iv(this.addr,t)}function d0(i,t){i.uniform2iv(this.addr,t)}function p0(i,t){i.uniform3iv(this.addr,t)}function m0(i,t){i.uniform4iv(this.addr,t)}function g0(i,t){i.uniform1uiv(this.addr,t)}function x0(i,t){i.uniform2uiv(this.addr,t)}function _0(i,t){i.uniform3uiv(this.addr,t)}function v0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc:a=Lu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function M0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nu,r[a])}function S0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uu,r[a])}function b0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Du,r[a])}function w0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s0(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function T0(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),a=fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_u(e,c===void 0?new mc(o,i,t):new gc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new xc(o),_u(e,d)),e=d}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);T0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E0=37297,A0=0;function C0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yu=new Kt;function R0(i){oe._getMatrix(yu,oe.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C0(i.getShaderSource(t),o)}else return r}function P0(i,t){let e=R0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var I0={[fr]:"Linear",[dr]:"Reinhard",[pr]:"Cineon",[mr]:"ACESFilmic",[xr]:"AgX",[_r]:"Neutral",[gr]:"Custom"};function L0(i,t){let e=I0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new X;function D0(){oe.getLuminanceCoefficients(Ro);let i=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function U0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(O0,k0)}var B0=new Map;function k0(i,t){let e=se[t];if(e===void 0){let n=B0.get(t);if(n!==void 0)e=se[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return _c(e)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(z0,V0)}function V0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G0={[ur]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function H0(i){return G0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[xi]:"ENVMAP_TYPE_CUBE",[Vi]:"ENVMAP_TYPE_CUBE",[vr]:"ENVMAP_TYPE_CUBE_UV"};function X0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":W0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var q0={[Vi]:"ENVMAP_MODE_REFRACTION"};function Y0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function $0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[i.combine]||"ENVMAP_BLENDING_NONE"}function J0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=H0(e),c=X0(e),f=Y0(e),d=$0(e),h=J0(e),p=N0(e),x=U0(r),y=s.createProgram(),m,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?se.tonemapping_pars_fragment:"",e.toneMapping!==un?L0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,P0("linearToOutputTexel",e.outputColorSpace),D0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=_c(a),a=Su(a,e),a=bu(a,e),o=_c(o),o=Su(o,e),o=bu(o,e),a=wu(a),o=wu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let P=w+m+a,M=w+g+o,A=vu(s,s.VERTEX_SHADER,P),S=vu(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(L){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(A)||"",Y=s.getShaderInfoLog(S)||"",V=I.trim(),K=z.trim(),$=Y.trim(),it=!0,st=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,S);else{let ft=Mu(s,A,"vertex"),vt=Mu(s,S,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+ft+`
`+vt)}else V!==""?Wt("WebGLProgram: Program Info Log:",V):(K===""||$==="")&&(st=!1);st&&(L.diagnostics={runnable:it,programLog:V,vertexShader:{log:K,prefix:m},fragmentShader:{log:$,prefix:g}})}s.deleteShader(A),s.deleteShader(S),_=new bs(s,y),T=F0(s,y)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,E0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=S,this}var Q0=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=Q0++,this.code=t,this.usedTimes=0}};function j0(i){return i===yi||i===Tr||i===Er}function tx(i,t,e,n,s,r){let a=new ds,o=new vc,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function y(_,T,k,L,I,z){let Y=L.fog,V=I.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||K,$),st=it&&it.mapping===vr?it.image.height:null,ft=p[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=vt!==void 0?vt.length:0,Qt=0;V.morphAttributes.position!==void 0&&(Qt=1),V.morphAttributes.normal!==void 0&&(Qt=2),V.morphAttributes.color!==void 0&&(Qt=3);let ie,jt,et,ut;if(ft){let It=Bn[ft];ie=It.vertexShader,jt=It.fragmentShader}else{ie=_.vertexShader,jt=_.fragmentShader;let It=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,It,me),et=It.id,ut=me.id}let ht=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),xt=I.isInstancedMesh===!0,Rt=I.isBatchedMesh===!0,de=!!_.map,$t=!!_.matcap,he=!!it,le=!!_.aoMap,Z=!!_.lightMap,E=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,Nt=!!_.displacementMap,Ht=!!_.emissiveMap,tt=!!_.metalnessMap,ae=!!_.roughnessMap,F=_.anisotropy>0,qt=_.clearcoat>0,kt=_.dispersion>0,b=_.iridescence>0,u=_.sheen>0,R=_.transmission>0,N=F&&!!_.anisotropyMap,O=qt&&!!_.clearcoatMap,Q=qt&&!!_.clearcoatNormalMap,rt=qt&&!!_.clearcoatRoughnessMap,W=b&&!!_.iridescenceMap,J=b&&!!_.iridescenceThicknessMap,ct=u&&!!_.sheenColorMap,Dt=u&&!!_.sheenRoughnessMap,ot=!!_.specularMap,pt=!!_.specularColorMap,At=!!_.specularIntensityMap,Bt=R&&!!_.transmissionMap,Jt=R&&!!_.thicknessMap,B=!!_.gradientMap,_t=!!_.alphaMap,nt=_.alphaTest>0,yt=!!_.alphaHash,wt=!!_.extensions,at=un;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(at=i.toneMapping);let Pt={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:jt,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Rt,batchingColor:Rt&&I._colorsTexture!==null,instancing:xt,instancingColor:xt&&I.instanceColor!==null,instancingMorph:xt&&I.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:$t,envMap:he,envMapMode:he&&it.mapping,envMapCubeUVHeight:st,aoMap:le,lightMap:Z,bumpMap:E,normalMap:St,displacementMap:Nt,emissiveMap:Ht,normalMapObjectSpace:St&&_.normalMapType===$h,normalMapTangentSpace:St&&_.normalMapType===Yl,packedNormalMap:St&&_.normalMapType===Yl&&j0(_.normalMap.format),metalnessMap:tt,roughnessMap:ae,anisotropy:F,anisotropyMap:N,clearcoat:qt,clearcoatMap:O,clearcoatNormalMap:Q,clearcoatRoughnessMap:rt,dispersion:kt,iridescence:b,iridescenceMap:W,iridescenceThicknessMap:J,sheen:u,sheenColorMap:ct,sheenRoughnessMap:Dt,specularMap:ot,specularColorMap:pt,specularIntensityMap:At,transmission:R,transmissionMap:Bt,thicknessMap:Jt,gradientMap:B,opaque:_.transparent===!1&&_.blending===Ni&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:nt,alphaHash:yt,combine:_.combine,mapUv:de&&x(_.map.channel),aoMapUv:le&&x(_.aoMap.channel),lightMapUv:Z&&x(_.lightMap.channel),bumpMapUv:E&&x(_.bumpMap.channel),normalMapUv:St&&x(_.normalMap.channel),displacementMapUv:Nt&&x(_.displacementMap.channel),emissiveMapUv:Ht&&x(_.emissiveMap.channel),metalnessMapUv:tt&&x(_.metalnessMap.channel),roughnessMapUv:ae&&x(_.roughnessMap.channel),anisotropyMapUv:N&&x(_.anisotropyMap.channel),clearcoatMapUv:O&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Q&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(_.sheenRoughnessMap.channel),specularMapUv:ot&&x(_.specularMap.channel),specularColorMapUv:pt&&x(_.specularColorMap.channel),specularIntensityMapUv:At&&x(_.specularIntensityMap.channel),transmissionMapUv:Bt&&x(_.transmissionMap.channel),thicknessMapUv:Jt&&x(_.thicknessMap.channel),alphaMapUv:_t&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(St||F),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(de||_t),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Qt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&_.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)T.push(k),T.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(g(T,_),w(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function w(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function P(_){let T=p[_.type],k;if(T){let L=Bn[T];k=jn.clone(L.uniforms)}else k=_.uniforms;return k}function M(_,T){let k=f.get(T);return k!==void 0?++k.usedTimes:(k=new K0(i,T,_,s),c.push(k),f.set(T,k)),k}function A(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function C(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:P,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:C}}function ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,y,m,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=p,w.material=x,w.materialVariant=a(h),w.groupOrder=y,w.renderOrder=h.renderOrder,w.z=m,w.group=g),t++,w}function l(h,p,x,y,m,g){let w=o(h,p,x,y,m,g);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):e.push(w)}function c(h,p,x,y,m,g){let w=o(h,p,x,y,m,g);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function f(h,p,x){e.length>1&&e.sort(h||nx),n.length>1&&n.sort(p||Eu),s.length>1&&s.sort(p||Eu),x&&(e.reverse(),n.reverse(),s.reverse())}function d(){for(let h=t,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new te};break;case"SpotLight":e={position:new X,direction:new X,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ax=0;function ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lx(i){let t=new sx,e=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Ee,a=new Ee;function o(c){let f=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,x=0,y=0,m=0,g=0,w=0,P=0,M=0,A=0,S=0,C=0;c.sort(ox);for(let T=0,k=c.length;T<k;T++){let L=c[T],I=L.color,z=L.intensity,Y=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===yi?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=I.r*z,d+=I.g*z,h+=I.b*z;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],z);C++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,it=e.get(L);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(I).multiplyScalar(z),K.distance=Y,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;let $=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,$.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[y]=$.matrix,L.castShadow){let it=e.get(L);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=V,M++}y++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(I).multiplyScalar(z),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=K,m++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let $=L.shadow,it=e.get(L);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,it.shadowCameraNear=$.camera.near,it.shadowCameraFar=$.camera.far,n.pointShadow[x]=it,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=L.shadow.matrix,P++}n.point[x]=K,x++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(z),K.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[g]=K,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==p||_.pointLength!==x||_.spotLength!==y||_.rectAreaLength!==m||_.hemiLength!==g||_.numDirectionalShadows!==w||_.numPointShadows!==P||_.numSpotShadows!==M||_.numSpotMaps!==A||_.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=M+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,_.directionalLength=p,_.pointLength=x,_.spotLength=y,_.rectAreaLength=m,_.hemiLength=g,_.numDirectionalShadows=w,_.numPointShadows=P,_.numSpotShadows=M,_.numSpotMaps=A,_.numLightProbes=C,n.version=ax++)}function l(c,f){let d=0,h=0,p=0,x=0,y=0,m=f.matrixWorldInverse;for(let g=0,w=c.length;g<w;g++){let P=c[g];if(P.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(P.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(P.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(P.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(P.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(P.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(P.width*.5,0,0),M.halfHeight.set(0,P.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(P.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(P.matrixWorld),M.position.applyMatrix4(m),h++}else if(P.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(P.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Cu(i){let t=new lx(i),e=[],n=[],s=[];function r(h){d.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function cx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cu(i),t.set(s,[o])):r>=a.length?(o=new Cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`,fx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],dx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ru=new Ee,Cr=new X,dc=new X;function px(i,t,e){let n=new nr,s=new Gt,r=new Gt,a=new pe,o=new Ta,l=new Ea,c={},f=e.maxTextureSize,d={[Jn]:Je,[Je]:Jn,[hn]:hn},h=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new ln;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let g=this.type;this.render=function(S,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Eh&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ur);let T=i.getRenderTarget(),k=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(xn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=g!==this.type;z&&C.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(V=>V.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,V=S.length;Y<V;Y++){let K=S[Y],$=K.shadow;if($===void 0){Wt("WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let it=$.getFrameExtents();s.multiply(it),r.copy($.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,$.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,$.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=st,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===_s){if(K.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Re(s.x,s.y,{format:yi,type:Fe,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),$.map.texture.name=K.name+".shadowMap",$.map.depthTexture=new Qn(s.x,s.y,An),$.map.depthTexture.name=K.name+".shadowMapDepth",$.map.depthTexture.format=Nn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ue,$.map.depthTexture.magFilter=Ue}else K.isPointLight?($.map=new Io(s.x),$.map.depthTexture=new wa(s.x,En)):($.map=new Re(s.x,s.y),$.map.depthTexture=new Qn(s.x,s.y,En)),$.map.depthTexture.name=K.name+".shadowMap",$.map.depthTexture.format=Nn,this.type===ur?($.map.depthTexture.compareFunction=st?Ao:Eo,$.map.depthTexture.minFilter=Oe,$.map.depthTexture.magFilter=Oe):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ue,$.map.depthTexture.magFilter=Ue);$.camera.updateProjectionMatrix()}let ft=$.map.isWebGLCubeRenderTarget?6:1;for(let vt=0;vt<ft;vt++){if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,vt),i.clear();else{vt===0&&(i.setRenderTarget($.map),i.clear());let bt=$.getViewport(vt);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),I.viewport(a)}if(K.isPointLight){let bt=$.camera,Qt=$.matrix,ie=K.distance||bt.far;ie!==bt.far&&(bt.far=ie,bt.updateProjectionMatrix()),Cr.setFromMatrixPosition(K.matrixWorld),bt.position.copy(Cr),dc.copy(bt.position),dc.add(fx[vt]),bt.up.copy(dx[vt]),bt.lookAt(dc),bt.updateMatrixWorld(),Qt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Ru.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ru,bt.coordinateSystem,bt.reversedDepth)}else $.updateMatrices(K);n=$.getFrustum(),M(C,_,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===_s&&w($,_),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,k,L)};function w(S,C){let _=t.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Re(s.x,s.y,{format:yi,type:Fe})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,_,h,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,_,p,y,null)}function P(S,C,_,T){let k=null,L=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)k=L;else if(k=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let I=k.uuid,z=C.uuid,Y=c[I];Y===void 0&&(Y={},c[I]=Y);let V=Y[z];V===void 0&&(V=k.clone(),Y[z]=V,C.addEventListener("dispose",A)),k=V}if(k.visible=C.visible,k.wireframe=C.wireframe,T===_s?k.side=C.shadowSide!==null?C.shadowSide:C.side:k.side=C.shadowSide!==null?C.shadowSide:d[C.side],k.alphaMap=C.alphaMap,k.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,k.map=C.map,k.clipShadows=C.clipShadows,k.clippingPlanes=C.clippingPlanes,k.clipIntersection=C.clipIntersection,k.displacementMap=C.displacementMap,k.displacementScale=C.displacementScale,k.displacementBias=C.displacementBias,k.wireframeLinewidth=C.wireframeLinewidth,k.linewidth=C.linewidth,_.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let I=i.properties.get(k);I.light=_}return k}function M(S,C,_,T,k){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===_s)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let z=t.update(S),Y=S.material;if(Array.isArray(Y)){let V=z.groups;for(let K=0,$=V.length;K<$;K++){let it=V[K],st=Y[it.materialIndex];if(st&&st.visible){let ft=P(S,st,T,k);S.onBeforeShadow(i,S,C,_,z,ft,it),i.renderBufferDirect(_,null,z,ft,S,it),S.onAfterShadow(i,S,C,_,z,ft,it)}}}else if(Y.visible){let V=P(S,Y,T,k);S.onBeforeShadow(i,S,C,_,z,V,null),i.renderBufferDirect(_,null,z,V,S,null),S.onAfterShadow(i,S,C,_,z,V,null)}}let I=S.children;for(let z=0,Y=I.length;z<Y;z++)M(I[z],C,_,T,k)}function A(S){S.target.removeEventListener("dispose",A);for(let _ in c){let T=c[_],k=S.target.uuid;k in T&&(T[k].dispose(),delete T[k])}}}function mx(i,t){function e(){let B=!1,_t=new pe,nt=null,yt=new pe(0,0,0,0);return{setMask:function(wt){nt!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),nt=wt)},setLocked:function(wt){B=wt},setClear:function(wt,at,Pt,It,me){me===!0&&(wt*=It,at*=It,Pt*=It),_t.set(wt,at,Pt,It),yt.equals(_t)===!1&&(i.clearColor(wt,at,Pt,It),yt.copy(_t))},reset:function(){B=!1,nt=null,yt.set(-1,0,0,0)}}}function n(){let B=!1,_t=!1,nt=null,yt=null,wt=null;return{setReversed:function(at){if(_t!==at){let Pt=t.get("EXT_clip_control");at?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),_t=at;let It=wt;wt=null,this.setClear(It)}},getReversed:function(){return _t},setTest:function(at){at?ht(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(at){nt!==at&&!B&&(i.depthMask(at),nt=at)},setFunc:function(at){if(_t&&(at=ru[at]),yt!==at){switch(at){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case Ui:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=at}},setLocked:function(at){B=at},setClear:function(at){wt!==at&&(wt=at,_t&&(at=1-at),i.clearDepth(at))},reset:function(){B=!1,nt=null,yt=null,wt=null,_t=!1}}}function s(){let B=!1,_t=null,nt=null,yt=null,wt=null,at=null,Pt=null,It=null,me=null;return{setTest:function(ue){B||(ue?ht(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ue){_t!==ue&&!B&&(i.stencilMask(ue),_t=ue)},setFunc:function(ue,Ke,nn){(nt!==ue||yt!==Ke||wt!==nn)&&(i.stencilFunc(ue,Ke,nn),nt=ue,yt=Ke,wt=nn)},setOp:function(ue,Ke,nn){(at!==ue||Pt!==Ke||It!==nn)&&(i.stencilOp(ue,Ke,nn),at=ue,Pt=Ke,It=nn)},setLocked:function(ue){B=ue},setClear:function(ue){me!==ue&&(i.clearStencil(ue),me=ue)},reset:function(){B=!1,_t=null,nt=null,yt=null,wt=null,at=null,Pt=null,It=null,me=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h={},p=new WeakMap,x=[],y=null,m=!1,g=null,w=null,P=null,M=null,A=null,S=null,C=null,_=new te(0,0,0),T=0,k=!1,L=null,I=null,z=null,Y=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,it=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(st)[1]),$=it>=1):st.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),$=it>=2);let ft=null,vt={},bt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),ie=new pe().fromArray(bt),jt=new pe().fromArray(Qt);function et(B,_t,nt,yt){let wt=new Uint8Array(4),at=i.createTexture();i.bindTexture(B,at),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(_t+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return at}let ut={};ut[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Ui),E(!1),St(Ul),ht(i.CULL_FACE),le(xn);function ht(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function Ot(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function xt(B,_t){return h[B]!==_t?(i.bindFramebuffer(B,_t),h[B]=_t,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Rt(B,_t){let nt=x,yt=!1;if(B){nt=p.get(_t),nt===void 0&&(nt=[],p.set(_t,nt));let wt=B.textures;if(nt.length!==wt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Pt=wt.length;at<Pt;at++)nt[at]=i.COLOR_ATTACHMENT0+at;nt.length=wt.length,yt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(nt)}function de(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let $t={[ci]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Rh]:i.FUNC_REVERSE_SUBTRACT};$t[Ph]=i.MIN,$t[Ih]=i.MAX;let he={[Lh]:i.ZERO,[Dh]:i.ONE,[Nh]:i.SRC_COLOR,[la]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function le(B,_t,nt,yt,wt,at,Pt,It,me,ue){if(B===xn){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(ht(i.BLEND),m=!0),B!==Ah){if(B!==g||ue!==k){if((w!==ci||A!==ci)&&(i.blendEquation(i.FUNC_ADD),w=ci,A=ci),ue)switch(B){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",B);break}P=null,M=null,S=null,C=null,_.set(0,0,0),T=0,g=B,k=ue}return}wt=wt||_t,at=at||nt,Pt=Pt||yt,(_t!==w||wt!==A)&&(i.blendEquationSeparate($t[_t],$t[wt]),w=_t,A=wt),(nt!==P||yt!==M||at!==S||Pt!==C)&&(i.blendFuncSeparate(he[nt],he[yt],he[at],he[Pt]),P=nt,M=yt,S=at,C=Pt),(It.equals(_)===!1||me!==T)&&(i.blendColor(It.r,It.g,It.b,me),_.copy(It),T=me),g=B,k=!1}function Z(B,_t){B.side===hn?Ot(i.CULL_FACE):ht(i.CULL_FACE);let nt=B.side===Je;_t&&(nt=!nt),E(nt),B.blending===Ni&&B.transparent===!1?le(xn):le(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let yt=B.stencilWrite;o.setTest(yt),yt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function E(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function St(B){B!==wh?(ht(i.CULL_FACE),B!==I&&(B===Ul?i.cullFace(i.BACK):B===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),I=B}function Nt(B){B!==z&&($&&i.lineWidth(B),z=B)}function Ht(B,_t,nt){B?(ht(i.POLYGON_OFFSET_FILL),(Y!==_t||V!==nt)&&(Y=_t,V=nt,a.getReversed()&&(_t=-_t),i.polygonOffset(_t,nt))):Ot(i.POLYGON_OFFSET_FILL)}function tt(B){B?ht(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ae(B){B===void 0&&(B=i.TEXTURE0+K-1),ft!==B&&(i.activeTexture(B),ft=B)}function F(B,_t,nt){nt===void 0&&(ft===null?nt=i.TEXTURE0+K-1:nt=ft);let yt=vt[nt];yt===void 0&&(yt={type:void 0,texture:void 0},vt[nt]=yt),(yt.type!==B||yt.texture!==_t)&&(ft!==nt&&(i.activeTexture(nt),ft=nt),i.bindTexture(B,_t||ut[B]),yt.type=B,yt.texture=_t)}function qt(){let B=vt[ft];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function u(){try{i.texSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function R(){try{i.texSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function Q(){try{i.texStorage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function rt(){try{i.texStorage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function W(){try{i.texImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function J(){try{i.texImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function ct(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Dt(B,_t){d[B]!==_t&&(i.pixelStorei(B,_t),d[B]=_t)}function ot(B){ie.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function pt(B){jt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),jt.copy(B))}function At(B,_t){let nt=c.get(_t);nt===void 0&&(nt=new WeakMap,c.set(_t,nt));let yt=nt.get(B);yt===void 0&&(yt=i.getUniformBlockIndex(_t,B.name),nt.set(B,yt))}function Bt(B,_t){let yt=c.get(_t).get(B);l.get(_t)!==yt&&(i.uniformBlockBinding(_t,yt,B.__bindingPointIndex),l.set(_t,yt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},ft=null,vt={},h={},p=new WeakMap,x=[],y=null,m=!1,g=null,w=null,P=null,M=null,A=null,S=null,C=null,_=new te(0,0,0),T=0,k=!1,L=null,I=null,z=null,Y=null,V=null,ie.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ot,bindFramebuffer:xt,drawBuffers:Rt,useProgram:de,setBlending:le,setMaterial:Z,setFlipSided:E,setCullFace:St,setLineWidth:Nt,setPolygonOffset:Ht,setScissorTest:tt,activeTexture:ae,bindTexture:F,unbindTexture:qt,compressedTexImage2D:kt,compressedTexImage3D:b,texImage2D:W,texImage3D:J,pixelStorei:Dt,getParameter:ct,updateUBOMapping:At,uniformBlockBinding:Bt,texStorage2D:Q,texStorage3D:rt,texSubImage2D:u,texSubImage3D:R,compressedTexSubImage2D:N,compressedTexSubImage3D:O,scissor:ot,viewport:pt,reset:Jt}}function gx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,f=new WeakMap,d=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(b,u){return x?new OffscreenCanvas(b,u):cs("canvas")}function m(b,u,R){let N=1,O=kt(b);if((O.width>R||O.height>R)&&(N=R/Math.max(O.width,O.height)),N<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Q=Math.floor(N*O.width),rt=Math.floor(N*O.height);h===void 0&&(h=y(Q,rt));let W=u?y(Q,rt):h;return W.width=Q,W.height=rt,W.getContext("2d").drawImage(b,0,0,Q,rt),Wt("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+Q+"x"+rt+")."),W}else return"data"in b&&Wt("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),b;return b}function g(b){return b.generateMipmaps}function w(b){i.generateMipmap(b)}function P(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,u,R,N,O,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let rt;N&&(rt=t.get("EXT_texture_norm16"),rt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=u;if(u===i.RED&&(R===i.FLOAT&&(W=i.R32F),R===i.HALF_FLOAT&&(W=i.R16F),R===i.UNSIGNED_BYTE&&(W=i.R8),R===i.UNSIGNED_SHORT&&rt&&(W=rt.R16_EXT),R===i.SHORT&&rt&&(W=rt.R16_SNORM_EXT)),u===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.R8UI),R===i.UNSIGNED_SHORT&&(W=i.R16UI),R===i.UNSIGNED_INT&&(W=i.R32UI),R===i.BYTE&&(W=i.R8I),R===i.SHORT&&(W=i.R16I),R===i.INT&&(W=i.R32I)),u===i.RG&&(R===i.FLOAT&&(W=i.RG32F),R===i.HALF_FLOAT&&(W=i.RG16F),R===i.UNSIGNED_BYTE&&(W=i.RG8),R===i.UNSIGNED_SHORT&&rt&&(W=rt.RG16_EXT),R===i.SHORT&&rt&&(W=rt.RG16_SNORM_EXT)),u===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RG8UI),R===i.UNSIGNED_SHORT&&(W=i.RG16UI),R===i.UNSIGNED_INT&&(W=i.RG32UI),R===i.BYTE&&(W=i.RG8I),R===i.SHORT&&(W=i.RG16I),R===i.INT&&(W=i.RG32I)),u===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RGB8UI),R===i.UNSIGNED_SHORT&&(W=i.RGB16UI),R===i.UNSIGNED_INT&&(W=i.RGB32UI),R===i.BYTE&&(W=i.RGB8I),R===i.SHORT&&(W=i.RGB16I),R===i.INT&&(W=i.RGB32I)),u===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),R===i.UNSIGNED_INT&&(W=i.RGBA32UI),R===i.BYTE&&(W=i.RGBA8I),R===i.SHORT&&(W=i.RGBA16I),R===i.INT&&(W=i.RGBA32I)),u===i.RGB&&(R===i.UNSIGNED_SHORT&&rt&&(W=rt.RGB16_EXT),R===i.SHORT&&rt&&(W=rt.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),u===i.RGBA){let J=Q?$s:oe.getTransfer(O);R===i.FLOAT&&(W=i.RGBA32F),R===i.HALF_FLOAT&&(W=i.RGBA16F),R===i.UNSIGNED_BYTE&&(W=J===fe?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&rt&&(W=rt.RGBA16_EXT),R===i.SHORT&&rt&&(W=rt.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function A(b,u){let R;return b?u===null||u===En||u===ys?R=i.DEPTH24_STENCIL8:u===An?R=i.DEPTH32F_STENCIL8:u===vs&&(R=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===En||u===ys?R=i.DEPTH_COMPONENT24:u===An?R=i.DEPTH_COMPONENT32F:u===vs&&(R=i.DEPTH_COMPONENT16),R}function S(b,u){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ue&&b.minFilter!==Oe?Math.log2(Math.max(u.width,u.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?u.mipmaps.length:1}function C(b){let u=b.target;u.removeEventListener("dispose",C),T(u),u.isVideoTexture&&f.delete(u),u.isHTMLTexture&&d.delete(u)}function _(b){let u=b.target;u.removeEventListener("dispose",_),L(u)}function T(b){let u=n.get(b);if(u.__webglInit===void 0)return;let R=b.source,N=p.get(R);if(N){let O=N[u.__cacheKey];O.usedTimes--,O.usedTimes===0&&k(b),Object.keys(N).length===0&&p.delete(R)}n.remove(b)}function k(b){let u=n.get(b);i.deleteTexture(u.__webglTexture);let R=b.source,N=p.get(R);delete N[u.__cacheKey],a.memory.textures--}function L(b){let u=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(u.__webglFramebuffer[N]))for(let O=0;O<u.__webglFramebuffer[N].length;O++)i.deleteFramebuffer(u.__webglFramebuffer[N][O]);else i.deleteFramebuffer(u.__webglFramebuffer[N]);u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer[N])}else{if(Array.isArray(u.__webglFramebuffer))for(let N=0;N<u.__webglFramebuffer.length;N++)i.deleteFramebuffer(u.__webglFramebuffer[N]);else i.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&i.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let N=0;N<u.__webglColorRenderbuffer.length;N++)u.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(u.__webglColorRenderbuffer[N]);u.__webglDepthRenderbuffer&&i.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let R=b.textures;for(let N=0,O=R.length;N<O;N++){let Q=n.get(R[N]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(R[N])}n.remove(b)}let I=0;function z(){I=0}function Y(){return I}function V(b){I=b}function K(){let b=I;return b>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function $(b){let u=[];return u.push(b.wrapS),u.push(b.wrapT),u.push(b.wrapR||0),u.push(b.magFilter),u.push(b.minFilter),u.push(b.anisotropy),u.push(b.internalFormat),u.push(b.format),u.push(b.type),u.push(b.generateMipmaps),u.push(b.premultiplyAlpha),u.push(b.flipY),u.push(b.unpackAlignment),u.push(b.colorSpace),u.join()}function it(b,u){let R=n.get(b);if(b.isVideoTexture&&F(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&R.__version!==b.version){let N=b.image;if(N===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(R,b,u);return}}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+u)}function st(b,u){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Ot(R,b,u);return}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+u)}function ft(b,u){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Ot(R,b,u);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+u)}function vt(b,u){let R=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&R.__version!==b.version){xt(R,b,u);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+u)}let bt={[xa]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},Qt={[Ue]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},ie={[Jh]:i.NEVER,[eu]:i.ALWAYS,[Kh]:i.LESS,[Eo]:i.LEQUAL,[Qh]:i.EQUAL,[Ao]:i.GEQUAL,[jh]:i.GREATER,[tu]:i.NOTEQUAL};function jt(b,u){if(u.type===An&&t.has("OES_texture_float_linear")===!1&&(u.magFilter===Oe||u.magFilter===Ga||u.magFilter===yr||u.magFilter===_i||u.minFilter===Oe||u.minFilter===Ga||u.minFilter===yr||u.minFilter===_i)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,bt[u.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,bt[u.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,bt[u.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Qt[u.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Qt[u.minFilter]),u.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ie[u.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===Ue||u.minFilter!==yr&&u.minFilter!==_i||u.type===An&&t.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||n.get(u).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,s.getMaxAnisotropy())),n.get(u).__currentAnisotropy=u.anisotropy}}}function et(b,u){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,u.addEventListener("dispose",C));let N=u.source,O=p.get(N);O===void 0&&(O={},p.set(N,O));let Q=$(u);if(Q!==b.__cacheKey){O[Q]===void 0&&(O[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),O[Q].usedTimes++;let rt=O[b.__cacheKey];rt!==void 0&&(O[b.__cacheKey].usedTimes--,rt.usedTimes===0&&k(u)),b.__cacheKey=Q,b.__webglTexture=O[Q].texture}return R}function ut(b,u,R){return Math.floor(Math.floor(b/R)/u)}function ht(b,u,R,N){let Q=b.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,u.width,u.height,R,N,u.data);else{Q.sort((Dt,ot)=>Dt.start-ot.start);let rt=0;for(let Dt=1;Dt<Q.length;Dt++){let ot=Q[rt],pt=Q[Dt],At=ot.start+ot.count,Bt=ut(pt.start,u.width,4),Jt=ut(ot.start,u.width,4);pt.start<=At+1&&Bt===Jt&&ut(pt.start+pt.count-1,u.width,4)===Bt?ot.count=Math.max(ot.count,pt.start+pt.count-ot.start):(++rt,Q[rt]=pt)}Q.length=rt+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,u.width);for(let Dt=0,ot=Q.length;Dt<ot;Dt++){let pt=Q[Dt],At=Math.floor(pt.start/4),Bt=Math.ceil(pt.count/4),Jt=At%u.width,B=Math.floor(At/u.width),_t=Bt,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Jt,B,_t,nt,R,N,u.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Ot(b,u,R){let N=i.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),u.isData3DTexture&&(N=i.TEXTURE_3D);let O=et(b,u),Q=u.source;e.bindTexture(N,b.__webglTexture,i.TEXTURE0+R);let rt=n.get(Q);if(Q.version!==rt.__version||O===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){let nt=oe.getPrimaries(oe.workingColorSpace),yt=u.colorSpace===Cn?null:oe.getPrimaries(u.colorSpace),wt=u.colorSpace===Cn||nt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment);let J=m(u.image,!1,s.maxTextureSize);J=qt(u,J);let ct=r.convert(u.format,u.colorSpace),Dt=r.convert(u.type),ot=M(u.internalFormat,ct,Dt,u.normalized,u.colorSpace,u.isVideoTexture);jt(N,u);let pt,At=u.mipmaps,Bt=u.isVideoTexture!==!0,Jt=rt.__version===void 0||O===!0,B=Q.dataReady,_t=S(u,J);if(u.isDepthTexture)ot=A(u.format===vi,u.type),Jt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,ot,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,ot,J.width,J.height,0,ct,Dt,null));else if(u.isDataTexture)if(At.length>0){Bt&&Jt&&e.texStorage2D(i.TEXTURE_2D,_t,ot,At[0].width,At[0].height);for(let nt=0,yt=At.length;nt<yt;nt++)pt=At[nt],Bt?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ct,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,nt,ot,pt.width,pt.height,0,ct,Dt,pt.data);u.generateMipmaps=!1}else Bt?(Jt&&e.texStorage2D(i.TEXTURE_2D,_t,ot,J.width,J.height),B&&ht(u,J,ct,Dt)):e.texImage2D(i.TEXTURE_2D,0,ot,J.width,J.height,0,ct,Dt,J.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){Bt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,ot,At[0].width,At[0].height,J.depth);for(let nt=0,yt=At.length;nt<yt;nt++)if(pt=At[nt],u.format!==_n)if(ct!==null)if(Bt){if(B)if(u.layerUpdates.size>0){let wt=nc(pt.width,pt.height,u.format,u.type);for(let at of u.layerUpdates){let Pt=pt.data.subarray(at*wt/pt.data.BYTES_PER_ELEMENT,(at+1)*wt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,at,pt.width,pt.height,1,ct,Pt)}u.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,J.depth,ct,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,ot,pt.width,pt.height,J.depth,0,pt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,J.depth,ct,Dt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,ot,pt.width,pt.height,J.depth,0,ct,Dt,pt.data)}else{Bt&&Jt&&e.texStorage2D(i.TEXTURE_2D,_t,ot,At[0].width,At[0].height);for(let nt=0,yt=At.length;nt<yt;nt++)pt=At[nt],u.format!==_n?ct!==null?Bt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ct,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,ot,pt.width,pt.height,0,pt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ct,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,nt,ot,pt.width,pt.height,0,ct,Dt,pt.data)}else if(u.isDataArrayTexture)if(Bt){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,ot,J.width,J.height,J.depth),B)if(u.layerUpdates.size>0){let nt=nc(J.width,J.height,u.format,u.type);for(let yt of u.layerUpdates){let wt=J.data.subarray(yt*nt/J.data.BYTES_PER_ELEMENT,(yt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,J.width,J.height,1,ct,Dt,wt)}u.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,Dt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,J.width,J.height,J.depth,0,ct,Dt,J.data);else if(u.isData3DTexture)Bt?(Jt&&e.texStorage3D(i.TEXTURE_3D,_t,ot,J.width,J.height,J.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,Dt,J.data)):e.texImage3D(i.TEXTURE_3D,0,ot,J.width,J.height,J.depth,0,ct,Dt,J.data);else if(u.isFramebufferTexture){if(Jt)if(Bt)e.texStorage2D(i.TEXTURE_2D,_t,ot,J.width,J.height);else{let nt=J.width,yt=J.height;for(let wt=0;wt<_t;wt++)e.texImage2D(i.TEXTURE_2D,wt,ot,nt,yt,0,ct,Dt,null),nt>>=1,yt>>=1}}else if(u.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),J.parentNode!==nt){nt.appendChild(J),d.add(u),nt.onpaint=yt=>{let wt=yt.changedElements;for(let at of d)wt.includes(at.image)&&(at.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let wt=i.RGBA,at=i.RGBA,Pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,wt,at,Pt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Bt&&Jt){let nt=kt(At[0]);e.texStorage2D(i.TEXTURE_2D,_t,ot,nt.width,nt.height)}for(let nt=0,yt=At.length;nt<yt;nt++)pt=At[nt],Bt?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,Dt,pt):e.texImage2D(i.TEXTURE_2D,nt,ot,ct,Dt,pt);u.generateMipmaps=!1}else if(Bt){if(Jt){let nt=kt(J);e.texStorage2D(i.TEXTURE_2D,_t,ot,nt.width,nt.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Dt,J)}else e.texImage2D(i.TEXTURE_2D,0,ot,ct,Dt,J);g(u)&&w(N),rt.__version=Q.version,u.onUpdate&&u.onUpdate(u)}b.__version=u.version}function xt(b,u,R){if(u.image.length!==6)return;let N=et(b,u),O=u.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let Q=n.get(O);if(O.version!==Q.__version||N===!0){e.activeTexture(i.TEXTURE0+R);let rt=oe.getPrimaries(oe.workingColorSpace),W=u.colorSpace===Cn?null:oe.getPrimaries(u.colorSpace),J=u.colorSpace===Cn||rt===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=u.isCompressedTexture||u.image[0].isCompressedTexture,Dt=u.image[0]&&u.image[0].isDataTexture,ot=[];for(let at=0;at<6;at++)!ct&&!Dt?ot[at]=m(u.image[at],!0,s.maxCubemapSize):ot[at]=Dt?u.image[at].image:u.image[at],ot[at]=qt(u,ot[at]);let pt=ot[0],At=r.convert(u.format,u.colorSpace),Bt=r.convert(u.type),Jt=M(u.internalFormat,At,Bt,u.normalized,u.colorSpace),B=u.isVideoTexture!==!0,_t=Q.__version===void 0||N===!0,nt=O.dataReady,yt=S(u,pt);jt(i.TEXTURE_CUBE_MAP,u);let wt;if(ct){B&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Jt,pt.width,pt.height);for(let at=0;at<6;at++){wt=ot[at].mipmaps;for(let Pt=0;Pt<wt.length;Pt++){let It=wt[Pt];u.format!==_n?At!==null?B?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,It.width,It.height,At,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Jt,It.width,It.height,0,It.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,It.width,It.height,At,Bt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,Jt,It.width,It.height,0,At,Bt,It.data)}}}else{if(wt=u.mipmaps,B&&_t){wt.length>0&&yt++;let at=kt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Jt,at.width,at.height)}for(let at=0;at<6;at++)if(Dt){B?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ot[at].width,ot[at].height,At,Bt,ot[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,ot[at].width,ot[at].height,0,At,Bt,ot[at].data);for(let Pt=0;Pt<wt.length;Pt++){let me=wt[Pt].image[at].image;B?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,me.width,me.height,At,Bt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Jt,me.width,me.height,0,At,Bt,me.data)}}else{B?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,At,Bt,ot[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Jt,At,Bt,ot[at]);for(let Pt=0;Pt<wt.length;Pt++){let It=wt[Pt];B?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,At,Bt,It.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,Jt,At,Bt,It.image[at])}}}g(u)&&w(i.TEXTURE_CUBE_MAP),Q.__version=O.version,u.onUpdate&&u.onUpdate(u)}b.__version=u.version}function Rt(b,u,R,N,O,Q){let rt=r.convert(R.format,R.colorSpace),W=r.convert(R.type),J=M(R.internalFormat,rt,W,R.normalized,R.colorSpace),ct=n.get(u),Dt=n.get(R);if(Dt.__renderTarget=u,!ct.__hasExternalTextures){let ot=Math.max(1,u.width>>Q),pt=Math.max(1,u.height>>Q);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,Q,J,ot,pt,u.depth,0,rt,W,null):e.texImage2D(O,Q,J,ot,pt,0,rt,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),ae(u)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,O,Dt.__webglTexture,0,tt(u)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,O,Dt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(b,u,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),u.depthBuffer){let N=u.depthTexture,O=N&&N.isDepthTexture?N.type:null,Q=A(u.stencilBuffer,O),rt=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(u)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(u),Q,u.width,u.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(u),Q,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,Q,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,b)}else{let N=u.textures;for(let O=0;O<N.length;O++){let Q=N[O],rt=r.convert(Q.format,Q.colorSpace),W=r.convert(Q.type),J=M(Q.internalFormat,rt,W,Q.normalized,Q.colorSpace);ae(u)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(u),J,u.width,u.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(u),J,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,J,u.width,u.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(b,u,R){let N=u.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(u.depthTexture);if(O.__renderTarget=u,(!O.__webglTexture||u.depthTexture.image.width!==u.width||u.depthTexture.image.height!==u.height)&&(u.depthTexture.image.width=u.width,u.depthTexture.image.height=u.height,u.depthTexture.needsUpdate=!0),N){if(O.__webglInit===void 0&&(O.__webglInit=!0,u.depthTexture.addEventListener("dispose",C)),O.__webglTexture===void 0){O.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),jt(i.TEXTURE_CUBE_MAP,u.depthTexture);let ct=r.convert(u.depthTexture.format),Dt=r.convert(u.depthTexture.type),ot;u.depthTexture.format===Nn?ot=i.DEPTH_COMPONENT24:u.depthTexture.format===vi&&(ot=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,u.width,u.height,0,ct,Dt,null)}}else it(u.depthTexture,0);let Q=O.__webglTexture,rt=tt(u),W=N?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,J=u.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(u.depthTexture.format===Nn)ae(u)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,Q,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,Q,0);else if(u.depthTexture.format===vi)ae(u)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,Q,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(b){let u=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==b.depthTexture){let N=b.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),N){let O=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,N.removeEventListener("dispose",O)};N.addEventListener("dispose",O),u.__depthDisposeCallback=O}u.__boundDepthTexture=N}if(b.depthTexture&&!u.__autoAllocateDepthBuffer)if(R)for(let N=0;N<6;N++)$t(u.__webglFramebuffer[N],b,N);else{let N=b.texture.mipmaps;N&&N.length>0?$t(u.__webglFramebuffer[0],b,0):$t(u.__webglFramebuffer,b,0)}else if(R){u.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[N]),u.__webglDepthbuffer[N]===void 0)u.__webglDepthbuffer[N]=i.createRenderbuffer(),de(u.__webglDepthbuffer[N],b,!1);else{let O=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=u.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,Q)}}else{let N=b.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=i.createRenderbuffer(),de(u.__webglDepthbuffer,b,!1);else{let O=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=u.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(b,u,R){let N=n.get(b);u!==void 0&&Rt(N.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&he(b)}function Z(b){let u=b.texture,R=n.get(b),N=n.get(u);b.addEventListener("dispose",_);let O=b.textures,Q=b.isWebGLCubeRenderTarget===!0,rt=O.length>1;if(rt||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=u.version,a.memory.textures++),Q){R.__webglFramebuffer=[];for(let W=0;W<6;W++)if(u.mipmaps&&u.mipmaps.length>0){R.__webglFramebuffer[W]=[];for(let J=0;J<u.mipmaps.length;J++)R.__webglFramebuffer[W][J]=i.createFramebuffer()}else R.__webglFramebuffer[W]=i.createFramebuffer()}else{if(u.mipmaps&&u.mipmaps.length>0){R.__webglFramebuffer=[];for(let W=0;W<u.mipmaps.length;W++)R.__webglFramebuffer[W]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(rt)for(let W=0,J=O.length;W<J;W++){let ct=n.get(O[W]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ae(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let W=0;W<O.length;W++){let J=O[W];R.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[W]);let ct=r.convert(J.format,J.colorSpace),Dt=r.convert(J.type),ot=M(J.internalFormat,ct,Dt,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),pt=tt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,R.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),de(R.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),jt(i.TEXTURE_CUBE_MAP,u);for(let W=0;W<6;W++)if(u.mipmaps&&u.mipmaps.length>0)for(let J=0;J<u.mipmaps.length;J++)Rt(R.__webglFramebuffer[W][J],b,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else Rt(R.__webglFramebuffer[W],b,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);g(u)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let W=0,J=O.length;W<J;W++){let ct=O[W],Dt=n.get(ct),ot=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ot=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Dt.__webglTexture),jt(ot,ct),Rt(R.__webglFramebuffer,b,ct,i.COLOR_ATTACHMENT0+W,ot,0),g(ct)&&w(ot)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(W=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,N.__webglTexture),jt(W,u),u.mipmaps&&u.mipmaps.length>0)for(let J=0;J<u.mipmaps.length;J++)Rt(R.__webglFramebuffer[J],b,u,i.COLOR_ATTACHMENT0,W,J);else Rt(R.__webglFramebuffer,b,u,i.COLOR_ATTACHMENT0,W,0);g(u)&&w(W),e.unbindTexture()}b.depthBuffer&&he(b)}function E(b){let u=b.textures;for(let R=0,N=u.length;R<N;R++){let O=u[R];if(g(O)){let Q=P(b),rt=n.get(O).__webglTexture;e.bindTexture(Q,rt),w(Q),e.unbindTexture()}}}let St=[],Nt=[];function Ht(b){if(b.samples>0){if(ae(b)===!1){let u=b.textures,R=b.width,N=b.height,O=i.COLOR_BUFFER_BIT,Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(b),W=u.length>1;if(W)for(let ct=0;ct<u.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let J=b.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ct=0;ct<u.length;ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);let Dt=n.get(u[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,R,N,0,0,R,N,O,i.NEAREST),l===!0&&(St.length=0,Nt.length=0,St.push(i.COLOR_ATTACHMENT0+ct),b.depthBuffer&&b.resolveDepthBuffer===!1&&(St.push(Q),Nt.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ct=0;ct<u.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);let Dt=n.get(u[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let u=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[u])}}}function tt(b){return Math.min(s.maxSamples,b.samples)}function ae(b){let u=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function F(b){let u=a.render.frame;f.get(b)!==u&&(f.set(b,u),b.update())}function qt(b,u){let R=b.colorSpace,N=b.format,O=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==Zs&&R!==Cn&&(oe.getTransfer(R)===fe?(N!==_n||O!==fn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",R)),u}function kt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=Y,this.setTextureUnits=V,this.setTexture2D=it,this.setTexture2DArray=st,this.setTexture3D=ft,this.setTextureCube=vt,this.rebindTextures=le,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function xx(i,t){function e(n,s=Cn){let r,a=oe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zl)return i.BYTE;if(n===Vl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Fe)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===_n)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===wr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ja||n===Ka||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===to||n===eo||n===no||n===io||n===Tr||n===so)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===to)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===no)return r.COMPRESSED_R11_EAC;if(n===io)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===so)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===Mo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===wo||n===Er||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:_x,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new Mc,g={},w=e.getContextAttributes(),P=null,M=null,A=[],S=[],C=new Gt,_=null,T=new We;T.viewport=new pe;let k=new We;k.viewport=new pe;let L=[T,k],I=new Ba,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ut=A[et];return ut===void 0&&(ut=new ps,A[et]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(et){let ut=A[et];return ut===void 0&&(ut=new ps,A[et]=ut),ut.getGripSpace()},this.getHand=function(et){let ut=A[et];return ut===void 0&&(ut=new ps,A[et]=ut),ut.getHandSpace()};function V(et){let ut=S.indexOf(et.inputSource);if(ut===-1)return;let ht=A[ut];ht!==void 0&&(ht.update(et.inputSource,et.frame,c||a),ht.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",$);for(let et=0;et<A.length;et++){let ut=S[et];ut!==null&&(S[et]=null,A[et].disconnect(ut))}z=null,Y=null,m.reset();for(let et in g)delete g[et];t.setRenderTarget(P),p=null,h=null,d=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ot=null,xt=null;w.depth&&(xt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=w.stencil?vi:Nn,Ot=w.stencil?ys:En);let Rt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Re(h.textureWidth,h.textureHeight,{format:_n,type:fn,depthTexture:new Qn(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Re(p.framebufferWidth,p.framebufferHeight,{format:_n,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(et){for(let ut=0;ut<et.removed.length;ut++){let ht=et.removed[ut],Ot=S.indexOf(ht);Ot>=0&&(S[Ot]=null,A[Ot].disconnect(ht))}for(let ut=0;ut<et.added.length;ut++){let ht=et.added[ut],Ot=S.indexOf(ht);if(Ot===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=S.length){S.push(ht),Ot=Rt;break}else if(S[Rt]===null){S[Rt]=ht,Ot=Rt;break}if(Ot===-1)break}let xt=A[Ot];xt&&xt.connect(ht)}}let it=new X,st=new X;function ft(et,ut,ht){it.setFromMatrixPosition(ut.matrixWorld),st.setFromMatrixPosition(ht.matrixWorld);let Ot=it.distanceTo(st),xt=ut.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,de=xt[14]/(xt[10]-1),$t=xt[14]/(xt[10]+1),he=(xt[9]+1)/xt[5],le=(xt[9]-1)/xt[5],Z=(xt[8]-1)/xt[0],E=(Rt[8]+1)/Rt[0],St=de*Z,Nt=de*E,Ht=Ot/(-Z+E),tt=Ht*-Z;if(ut.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(tt),et.translateZ(Ht),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),xt[10]===-1)et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let ae=de+Ht,F=$t+Ht,qt=St-tt,kt=Nt+(Ot-tt),b=he*$t/F*ae,u=le*$t/F*ae;et.projectionMatrix.makePerspective(qt,kt,b,u,ae,F),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,ut){ut===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ut.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ut=et.near,ht=et.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),I.near=k.near=T.near=ut,I.far=k.far=T.far=ht,(z!==I.near||Y!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,Y=I.far),I.layers.mask=et.layers.mask|6,T.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let Ot=et.parent,xt=I.cameras;vt(I,Ot);for(let Rt=0;Rt<xt.length;Rt++)vt(xt[Rt],Ot);xt.length===2?ft(I,T,k):I.projectionMatrix.copy(T.projectionMatrix),bt(et,I,Ot)};function bt(et,ut,ht){ht===null?et.matrix.copy(ut.matrixWorld):(et.matrix.copy(ht.matrixWorld),et.matrix.invert(),et.matrix.multiply(ut.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=us*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(et){return g[et]};let Qt=null;function ie(et,ut){if(f=ut.getViewerPose(c||a),x=ut,f!==null){let ht=f.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ot=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,Ot=!0);for(let $t=0;$t<ht.length;$t++){let he=ht[$t],le=null;if(p!==null)le=p.getViewport(he);else{let E=d.getViewSubImage(h,he);le=E.viewport,$t===0&&(t.setRenderTargetTextures(M,E.colorTexture,E.depthStencilTexture),t.setRenderTarget(M))}let Z=L[$t];Z===void 0&&(Z=new We,Z.layers.enable($t),Z.viewport=new pe,L[$t]=Z),Z.matrix.fromArray(he.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(he.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(le.x,le.y,le.width,le.height),$t===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ot===!0&&I.cameras.push(Z)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let $t=d.getDepthInformation(ht[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let $t=0;$t<ht.length;$t++){let he=ht[$t].camera;if(he){let le=g[he];le||(le=new sr,g[he]=le);let Z=d.getCameraImage(he);le.sourceTexture=Z}}}}for(let ht=0;ht<A.length;ht++){let Ot=S[ht],xt=A[ht];Ot!==null&&xt!==void 0&&xt.update(Ot,ut,c||a)}Qt&&Qt(et,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let jt=new Pu;jt.setAnimationLoop(ie),this.setAnimationLoop=function(et){Qt=et},this.dispose=function(){}}},yx=new Ee,Fu=new Kt;Fu.set(-1,0,0,0,1,0,0,0,1);function Mx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jl(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,P,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),P=w.envMap,M=w.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=P*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let S=A.program;n.uniformBlockBinding(M,S)}function c(M,A){let S=s[M.id];S===void 0&&(m(M),S=f(M),s[M.id]=S,M.addEventListener("dispose",w));let C=A.program;n.updateUBOMapping(M,C);let _=t.render.frame;r[M.id]!==_&&(h(M),r[M.id]=_)}function f(M){let A=d();M.__bindingPointIndex=A;let S=i.createBuffer(),C=M.__size,_=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let A=s[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,T=S.length;_<T;_++){let k=S[_];if(Array.isArray(k))for(let L=0,I=k.length;L<I;L++)p(k[L],_,L,C);else p(k,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,A,S,C){if(y(M,A,S,C)===!0){let _=M.__offset,T=M.value;if(Array.isArray(T)){let k=0;for(let L=0;L<T.length;L++){let I=T[L],z=g(I);x(I,M.__data,k),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(T,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function x(M,A,S){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,S)}function y(M,A,S,C){let _=M.value,T=A+"_"+S;if(C[T]===void 0)return typeof _=="number"||typeof _=="boolean"?C[T]=_:ArrayBuffer.isView(_)?C[T]=_.slice():C[T]=_.clone(),!0;{let k=C[T];if(typeof _=="number"||typeof _=="boolean"){if(k!==_)return C[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(k.equals(_)===!1)return k.copy(_),!0}}return!1}function m(M){let A=M.uniforms,S=0,C=16;for(let T=0,k=A.length;T<k;T++){let L=Array.isArray(A[T])?A[T]:[A[T]];for(let I=0,z=L.length;I<z;I++){let Y=L[I],V=Array.isArray(Y.value)?Y.value:[Y.value];for(let K=0,$=V.length;K<$;K++){let it=V[K],st=g(it),ft=S%C,vt=ft%st.boundary,bt=ft+vt;S+=vt,bt!==0&&C-bt<st.storage&&(S+=C-bt),Y.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=st.storage}}}let _=S%C;return _>0&&(S+=C-_),M.__size=S,M.__cache={},this}function g(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",M),A}function w(M){let A=M.target;A.removeEventListener("dispose",w);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function P(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:P}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function wx(){return On===null&&(On=new ba(bx,16,16,yi,Fe),On.name="DFG_LUT",On.minFilter=Oe,On.magFilter=Oe,On.wrapS=Dn,On.wrapT=Dn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var Lo=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=fn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=p,m=new Set([Za,Ya,qa]),g=new Set([fn,En,vs,ys,Wa,Xa]),w=new Uint32Array(4),P=new Int32Array(4),M=new X,A=null,S=null,C=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,L=!1,I=null,z=null,Y=null,V=null;this._outputColorSpace=He;let K=0,$=0,it=null,st=-1,ft=null,vt=new pe,bt=new pe,Qt=null,ie=new te(0),jt=0,et=e.width,ut=e.height,ht=1,Ot=null,xt=null,Rt=new pe(0,0,et,ut),de=new pe(0,0,et,ut),$t=!1,he=new nr,le=!1,Z=!1,E=new Ee,St=new X,Nt=new pe,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ae(){return it===null?ht:1}let F=n;function qt(v,D){return e.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ke,!1),F===null){let D="webgl2";if(F=qt(D,v),F===null)throw qt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(v){throw Xt("WebGLRenderer: "+v.message),v}let kt,b,u,R,N,O,Q,rt,W,J,ct,Dt,ot,pt,At,Bt,Jt,B,_t,nt,yt,wt,at;function Pt(){kt=new Ig(F),kt.init(),yt=new xx(F,kt),b=new bg(F,kt,t,yt),u=new mx(F,kt),b.reversedDepthBuffer&&h&&u.buffers.depth.setReversed(!0),z=F.createFramebuffer(),Y=F.createFramebuffer(),V=F.createFramebuffer(),R=new Ng(F),N=new ex,O=new gx(F,kt,u,N,b,yt,R),Q=new Pg(k),rt=new Bd(F),wt=new Mg(F,rt),W=new Lg(F,rt,R,wt),J=new Fg(F,W,rt,wt,R),B=new Ug(F,b,O),At=new wg(N),ct=new tx(k,Q,kt,b,wt,At),Dt=new Mx(k,N),ot=new ix,pt=new cx(kt),Jt=new yg(k,Q,u,J,x,l),Bt=new px(k,J,b),at=new Sx(F,R,b,u),_t=new Sg(F,kt,R),nt=new Dg(F,kt,R),R.programs=ct.programs,k.capabilities=b,k.extensions=kt,k.properties=N,k.renderLists=ot,k.shadowMap=Bt,k.state=u,k.info=R}Pt(),y!==fn&&(T=new Bg(y,e.width,e.height,o,s,r));let It=new Sc(k,F);this.xr=It,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(v){v!==void 0&&(ht=v,this.setSize(et,ut,!1))},this.getSize=function(v){return v.set(et,ut)},this.setSize=function(v,D,q=!0){if(It.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=v,ut=D,e.width=Math.floor(v*ht),e.height=Math.floor(D*ht),q===!0&&(e.style.width=v+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(et*ht,ut*ht).floor()},this.setDrawingBufferSize=function(v,D,q){et=v,ut=D,ht=q,e.width=Math.floor(v*q),e.height=Math.floor(D*q),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(y===fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(vt)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,D,q,H){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,D,q,H),u.viewport(vt.copy(Rt).multiplyScalar(ht).round())},this.getScissor=function(v){return v.copy(de)},this.setScissor=function(v,D,q,H){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,D,q,H),u.scissor(bt.copy(de).multiplyScalar(ht).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(v){u.setScissorTest($t=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){xt=v},this.getClearColor=function(v){return v.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,q=!0){let H=0;if(v){let G=!1;if(it!==null){let mt=it.texture.format;G=m.has(mt)}if(G){let mt=it.texture.type,Tt=g.has(mt),dt=Jt.getClearColor(),lt=Jt.getClearAlpha(),Ct=dt.r,zt=dt.g,Yt=dt.b;Tt?(w[0]=Ct,w[1]=zt,w[2]=Yt,w[3]=lt,F.clearBufferuiv(F.COLOR,0,w)):(P[0]=Ct,P[1]=zt,P[2]=Yt,P[3]=lt,F.clearBufferiv(F.COLOR,0,P))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ke,!1),Jt.dispose(),ot.dispose(),pt.dispose(),N.dispose(),Q.dispose(),J.dispose(),wt.dispose(),at.dispose(),ct.dispose(),It.dispose(),It.removeEventListener("sessionstart",Xi),It.removeEventListener("sessionend",Ti),zn.stop()};function me(v){v.preventDefault(),Jl("WebGLRenderer: Context Lost."),L=!0}function ue(){Jl("WebGLRenderer: Context Restored."),L=!1;let v=R.autoReset,D=Bt.enabled,q=Bt.autoUpdate,H=Bt.needsUpdate,G=Bt.type;Pt(),R.autoReset=v,Bt.enabled=D,Bt.autoUpdate=q,Bt.needsUpdate=H,Bt.type=G}function Ke(v){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function nn(v){let D=v.target;D.removeEventListener("dispose",nn),Nr(D)}function Nr(v){Ls(v),N.remove(v)}function Ls(v){let D=N.get(v).programs;D!==void 0&&(D.forEach(function(q){ct.releaseProgram(q)}),v.isShaderMaterial&&ct.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,q,H,G,mt){D===null&&(D=Ht);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,dt=Zt(v,D,q,H,G);u.setMaterial(H,Tt);let lt=q.index,Ct=1;if(H.wireframe===!0){if(lt=W.getWireframeAttribute(q),lt===void 0)return;Ct=2}let zt=q.drawRange,Yt=q.attributes.position,Ut=zt.start*Ct,re=(zt.start+zt.count)*Ct;mt!==null&&(Ut=Math.max(Ut,mt.start*Ct),re=Math.min(re,(mt.start+mt.count)*Ct)),lt!==null?(Ut=Math.max(Ut,0),re=Math.min(re,lt.count)):Yt!=null&&(Ut=Math.max(Ut,0),re=Math.min(re,Yt.count));let ve=re-Ut;if(ve<0||ve===1/0)return;wt.setup(G,H,dt,q,lt);let Me,Vt=_t;if(lt!==null&&(Me=rt.get(lt),Vt=nt,Vt.setIndex(Me)),G.isMesh)H.wireframe===!0?(u.setLineWidth(H.wireframeLinewidth*ae()),Vt.setMode(F.LINES)):Vt.setMode(F.TRIANGLES);else if(G.isLine){let Se=H.linewidth;Se===void 0&&(Se=1),u.setLineWidth(Se*ae()),G.isLineSegments?Vt.setMode(F.LINES):G.isLineLoop?Vt.setMode(F.LINE_LOOP):Vt.setMode(F.LINE_STRIP)}else G.isPoints?Vt.setMode(F.POINTS):G.isSprite&&Vt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Se=G._multiDrawStarts,gt=G._multiDrawCounts,Be=G._multiDrawCount,ne=lt?rt.get(lt).bytesPerElement:1,ke=N.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<Be;Ye++)ke.setValue(F,"_gl_DrawID",Ye),Vt.render(Se[Ye]/ne,gt[Ye])}else if(G.isInstancedMesh)Vt.renderInstances(Ut,ve,G.count);else if(q.isInstancedBufferGeometry){let Se=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,gt=Math.min(q.instanceCount,Se);Vt.renderInstances(Ut,ve,gt)}else Vt.render(Ut,ve)};function Ds(v,D,q){v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=Je,v.needsUpdate=!0,j(v,D,q),v.side=Jn,v.needsUpdate=!0,j(v,D,q),v.side=hn):j(v,D,q)}this.compile=function(v,D,q=null){q===null&&(q=v),S=pt.get(q),S.init(D),_.push(S),q.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),v!==q&&v.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights();let H=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let dt=mt[Tt];Ds(dt,q,G),H.add(dt)}else Ds(mt,q,G),H.add(mt)}),S=_.pop(),H},this.compileAsync=function(v,D,q=null){let H=this.compile(v,D,q);return new Promise(G=>{function mt(){if(H.forEach(function(Tt){N.get(Tt).currentProgram.isReady()&&H.delete(Tt)}),H.size===0){G(v);return}setTimeout(mt,10)}kt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Wi=null;function Ns(v){Wi&&Wi(v)}function Xi(){zn.stop()}function Ti(){zn.start()}let zn=new Pu;zn.setAnimationLoop(Ns),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(v){Wi=v,It.setAnimationLoop(v),v===null?zn.stop():zn.start()},It.addEventListener("sessionstart",Xi),It.addEventListener("sessionend",Ti),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(v,D);let q=It.enabled===!0&&It.isPresenting===!0,H=T!==null&&(it===null||q)&&T.begin(k,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(D),D=It.getCamera()),v.isScene===!0&&v.onBeforeRender(k,v,D,it),S=pt.get(v,_.length),S.init(D),S.state.textureUnits=O.getTextureUnits(),_.push(S),E.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),he.setFromProjectionMatrix(E,wn,D.reversedDepth),Z=this.localClippingEnabled,le=At.init(this.clippingPlanes,Z),A=ot.get(v,C.length),A.init(),C.push(A),It.enabled===!0&&It.isPresenting===!0){let Tt=k.xr.getDepthSensingMesh();Tt!==null&&Us(Tt,D,-1/0,k.sortObjects)}Us(v,D,0,k.sortObjects),A.finish(),k.sortObjects===!0&&A.sort(Ot,xt,D.reversedDepth),tt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,tt&&Jt.addToRenderList(A,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&At.beginShadows();let G=S.state.shadowsArray;if(Bt.render(G,v,D),le===!0&&At.endShadows(),(H&&T.hasRenderPass())===!1){let Tt=A.opaque,dt=A.transmissive;if(S.setupLights(),D.isArrayCamera){let lt=D.cameras;if(dt.length>0)for(let Ct=0,zt=lt.length;Ct<zt;Ct++){let Yt=lt[Ct];ti(Tt,dt,v,Yt)}tt&&Jt.render(v);for(let Ct=0,zt=lt.length;Ct<zt;Ct++){let Yt=lt[Ct];yn(A,v,Yt,Yt.viewport)}}else dt.length>0&&ti(Tt,dt,v,D),tt&&Jt.render(v),yn(A,v,D)}it!==null&&$===0&&(O.updateMultisampleRenderTarget(it),O.updateRenderTargetMipmap(it)),H&&T.end(k),v.isScene===!0&&v.onAfterRender(k,v,D),wt.resetDefaultState(),st=-1,ft=null,_.pop(),_.length>0?(S=_[_.length-1],O.setTextureUnits(S.state.textureUnits),le===!0&&At.setGlobalState(k.clippingPlanes,S.state.camera)):S=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,I!==null&&I.renderEnd()};function Us(v,D,q,H){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLightProbeGrid)S.pushLightProbeGrid(v);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||he.intersectsSprite(v)){H&&Nt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(E);let Tt=J.update(v),dt=v.material;dt.visible&&A.push(v,Tt,dt,q,Nt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||he.intersectsObject(v))){let Tt=J.update(v),dt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Nt.copy(v.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(v.matrixWorld).applyMatrix4(E)),Array.isArray(dt)){let lt=Tt.groups;for(let Ct=0,zt=lt.length;Ct<zt;Ct++){let Yt=lt[Ct],Ut=dt[Yt.materialIndex];Ut&&Ut.visible&&A.push(v,Tt,Ut,q,Nt.z,Yt)}}else dt.visible&&A.push(v,Tt,dt,q,Nt.z,null)}}let mt=v.children;for(let Tt=0,dt=mt.length;Tt<dt;Tt++)Us(mt[Tt],D,q,H)}function yn(v,D,q,H){let{opaque:G,transmissive:mt,transparent:Tt}=v;S.setupLightsView(q),le===!0&&At.setGlobalState(k.clippingPlanes,q),H&&u.viewport(vt.copy(H)),G.length>0&&Ei(G,D,q),mt.length>0&&Ei(mt,D,q),Tt.length>0&&Ei(Tt,D,q),u.buffers.depth.setTest(!0),u.buffers.depth.setMask(!0),u.buffers.color.setMask(!0),u.setPolygonOffset(!1)}function ti(v,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ut=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Re(1,1,{generateMipmaps:!0,type:Ut?Fe:fn,minFilter:_i,samples:Math.max(4,b.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let mt=S.state.transmissionRenderTarget[H.id],Tt=H.viewport||vt;mt.setSize(Tt.z*k.transmissionResolutionScale,Tt.w*k.transmissionResolutionScale);let dt=k.getRenderTarget(),lt=k.getActiveCubeFace(),Ct=k.getActiveMipmapLevel();k.setRenderTarget(mt),k.getClearColor(ie),jt=k.getClearAlpha(),jt<1&&k.setClearColor(16777215,.5),k.clear(),tt&&Jt.render(q);let zt=k.toneMapping;k.toneMapping=un;let Yt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),le===!0&&At.setGlobalState(k.clippingPlanes,H),Ei(v,q,H),O.updateMultisampleRenderTarget(mt),O.updateRenderTargetMipmap(mt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let re=0,ve=D.length;re<ve;re++){let Me=D[re],{object:Vt,geometry:Se,material:gt,group:Be}=Me;if(gt.side===hn&&Vt.layers.test(H.layers)){let ne=gt.side;gt.side=Je,gt.needsUpdate=!0,U(Vt,q,H,Se,gt,Be),gt.side=ne,gt.needsUpdate=!0,Ut=!0}}Ut===!0&&(O.updateMultisampleRenderTarget(mt),O.updateRenderTargetMipmap(mt))}k.setRenderTarget(dt,lt,Ct),k.setClearColor(ie,jt),Yt!==void 0&&(H.viewport=Yt),k.toneMapping=zt}function Ei(v,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let G=0,mt=v.length;G<mt;G++){let Tt=v[G],{object:dt,geometry:lt,group:Ct}=Tt,zt=Tt.material;zt.allowOverride===!0&&H!==null&&(zt=H),dt.layers.test(q.layers)&&U(dt,D,q,lt,zt,Ct)}}function U(v,D,q,H,G,mt){v.onBeforeRender(k,D,q,H,G,mt),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(k,D,q,H,v,mt),G.transparent===!0&&G.side===hn&&G.forceSinglePass===!1?(G.side=Je,G.needsUpdate=!0,k.renderBufferDirect(q,D,H,G,v,mt),G.side=Jn,G.needsUpdate=!0,k.renderBufferDirect(q,D,H,G,v,mt),G.side=hn):k.renderBufferDirect(q,D,H,G,v,mt),v.onAfterRender(k,D,q,H,G,mt)}function j(v,D,q){D.isScene!==!0&&(D=Ht);let H=N.get(v),G=S.state.lights,mt=S.state.shadowsArray,Tt=G.state.version,dt=ct.getParameters(v,G.state,mt,D,q,S.state.lightProbeGridArray),lt=ct.getProgramCacheKey(dt),Ct=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=Q.get(v.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",nn),Ct=new Map,H.programs=Ct);let Yt=Ct.get(lt);if(Yt!==void 0){if(H.currentProgram===Yt&&H.lightsStateVersion===Tt)return Mt(v,dt),Yt}else dt.uniforms=ct.getUniforms(v),I!==null&&v.isNodeMaterial&&I.build(v,q,dt),v.onBeforeCompile(dt,k),Yt=ct.acquireProgram(dt,lt),Ct.set(lt,Yt),H.uniforms=dt.uniforms;let Ut=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ut.clippingPlanes=At.uniform),Mt(v,dt),H.needsLights=_e(v),H.lightsStateVersion=Tt,H.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),H.lightProbeGrid=S.state.lightProbeGridArray.length>0,H.currentProgram=Yt,H.uniformsList=null,Yt}function Lt(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=bs.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Mt(v,D){let q=N.get(v);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Ft(v,D){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;M.setFromMatrixPosition(D.matrixWorld);for(let q=0,H=v.length;q<H;q++){let G=v[q];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function Zt(v,D,q,H,G){D.isScene!==!0&&(D=Ht),O.resetTextureUnits();let mt=D.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,dt=it===null?k.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:oe.workingColorSpace,lt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=Q.get(H.envMap||Tt,lt),zt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color,Me=un;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=k.toneMapping);let Vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=Vt!==void 0?Vt.length:0,gt=N.get(H),Be=S.state.lights;if(le===!0&&(Z===!0||v!==ft)){let xe=v===ft&&H.id===st;At.setState(H,v,xe)}let ne=!1;H.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==Be.state.version||gt.outputColorSpace!==dt||G.isBatchedMesh&&gt.batching===!1||!G.isBatchedMesh&&gt.batching===!0||G.isBatchedMesh&&gt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&gt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&gt.instancing===!1||!G.isInstancedMesh&&gt.instancing===!0||G.isSkinnedMesh&&gt.skinning===!1||!G.isSkinnedMesh&&gt.skinning===!0||G.isInstancedMesh&&gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&gt.instancingMorph===!1&&G.morphTexture!==null||gt.envMap!==Ct||H.fog===!0&&gt.fog!==mt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==At.numPlanes||gt.numIntersection!==At.numIntersection)||gt.vertexAlphas!==zt||gt.vertexTangents!==Yt||gt.morphTargets!==Ut||gt.morphNormals!==re||gt.morphColors!==ve||gt.toneMapping!==Me||gt.morphTargetsCount!==Se||!!gt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ne=!0):(ne=!0,gt.__version=H.version);let ke=gt.currentProgram;ne===!0&&(ke=j(H,D,G),I&&H.isNodeMaterial&&I.onUpdateProgram(H,ke,gt));let Ye=!1,sn=!1,Pn=!1,ge=ke.getUniforms(),be=gt.uniforms;if(u.useProgram(ke.program)&&(Ye=!0,sn=!0,Pn=!0),H.id!==st&&(st=H.id,sn=!0),gt.needsLights){let xe=Ft(S.state.lightProbeGridArray,G);gt.lightProbeGrid!==xe&&(gt.lightProbeGrid=xe,sn=!0)}if(Ye||ft!==v){u.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",v.projectionMatrix),ge.setValue(F,"viewMatrix",v.matrixWorldInverse);let In=ge.map.cameraPosition;In!==void 0&&In.setValue(F,St.setFromMatrixPosition(v.matrixWorld)),b.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),ft!==v&&(ft=v,sn=!0,Pn=!0)}if(gt.needsLights&&(Be.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",Be.state.directionalShadowMap,O),Be.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",Be.state.spotShadowMap,O),Be.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",Be.state.pointShadowMap,O)),G.isSkinnedMesh){ge.setOptional(F,G,"bindMatrix"),ge.setOptional(F,G,"bindMatrixInverse");let xe=G.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ge.setValue(F,"boneTexture",xe.boneTexture,O))}G.isBatchedMesh&&(ge.setOptional(F,G,"batchingTexture"),ge.setValue(F,"batchingTexture",G._matricesTexture,O),ge.setOptional(F,G,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",G._indirectTexture,O),ge.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",G._colorsTexture,O));let Qe=q.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&B.update(G,q,ke),(sn||gt.receiveShadow!==G.receiveShadow)&&(gt.receiveShadow=G.receiveShadow,ge.setValue(F,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(be.envMapIntensity.value=D.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=wx()),sn){if(ge.setValue(F,"toneMappingExposure",k.toneMappingExposure),gt.needsLights&&Ce(be,Pn),mt&&H.fog===!0&&Dt.refreshFogUniforms(be,mt),Dt.refreshMaterialUniforms(be,H,ht,ut,S.state.transmissionRenderTarget[v.id]),gt.needsLights&&gt.lightProbeGrid){let xe=gt.lightProbeGrid;be.probesSH.value=xe.texture,be.probesMin.value.copy(xe.boundingBox.min),be.probesMax.value.copy(xe.boundingBox.max),be.probesResolution.value.copy(xe.resolution)}bs.upload(F,Lt(gt),be,O)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bs.upload(F,Lt(gt),be,O),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(F,"center",G.center),ge.setValue(F,"modelViewMatrix",G.modelViewMatrix),ge.setValue(F,"normalMatrix",G.normalMatrix),ge.setValue(F,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let xe=H.uniformsGroups;for(let In=0,ei=xe.length;In<ei;In++){let Fs=xe[In];at.update(Fs,ke),at.bind(Fs,ke)}}return ke}function Ce(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function _e(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,D,q){let H=N.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),N.get(v.texture).__webglTexture=D,N.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let q=N.get(v);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,q=0){it=v,K=D,$=q;let H=null,G=!1,mt=!1;if(v){let dt=N.get(v);if(dt.__useDefaultFramebuffer!==void 0){u.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),vt.copy(v.viewport),bt.copy(v.scissor),Qt=v.scissorTest,u.viewport(vt),u.scissor(bt),u.setScissorTest(Qt),st=-1;return}else if(dt.__webglFramebuffer===void 0)O.setupRenderTarget(v);else if(dt.__hasExternalTextures)O.rebindTextures(v,N.get(v.texture).__webglTexture,N.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let zt=v.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&N.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(v)}}let lt=v.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(mt=!0);let Ct=N.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[D])?H=Ct[D][q]:H=Ct[D],G=!0):v.samples>0&&O.useMultisampledRTT(v)===!1?H=N.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[q]:H=Ct,vt.copy(v.viewport),bt.copy(v.scissor),Qt=v.scissorTest}else vt.copy(Rt).multiplyScalar(ht).floor(),bt.copy(de).multiplyScalar(ht).floor(),Qt=$t;if(q!==0&&(H=z),u.bindFramebuffer(F.FRAMEBUFFER,H)&&u.drawBuffers(v,H),u.viewport(vt),u.scissor(bt),u.setScissorTest(Qt),G){let dt=N.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,q)}else if(mt){let dt=D;for(let lt=0;lt<v.textures.length;lt++){let Ct=N.get(v.textures[lt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+lt,Ct.__webglTexture,q,dt)}}else if(v!==null&&q!==0){let dt=N.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,q)}st=-1},this.readRenderTargetPixels=function(v,D,q,H,G,mt,Tt,dt=0){if(!(v&&v.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=N.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(lt=lt[Tt]),lt){u.bindFramebuffer(F.FRAMEBUFFER,lt);try{let Ct=v.textures[dt],zt=Ct.format,Yt=Ct.type;if(v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt),!b.textureFormatReadable(zt)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!b.textureTypeReadable(Yt)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-H&&q>=0&&q<=v.height-G&&F.readPixels(D,q,H,G,yt.convert(zt),yt.convert(Yt),mt)}finally{let Ct=it!==null?N.get(it).__webglFramebuffer:null;u.bindFramebuffer(F.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,D,q,H,G,mt,Tt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=N.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(lt=lt[Tt]),lt)if(D>=0&&D<=v.width-H&&q>=0&&q<=v.height-G){u.bindFramebuffer(F.FRAMEBUFFER,lt);let Ct=v.textures[dt],zt=Ct.format,Yt=Ct.type;if(v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt),!b.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!b.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(D,q,H,G,yt.convert(zt),yt.convert(Yt),0);let re=it!==null?N.get(it).__webglFramebuffer:null;u.bindFramebuffer(F.FRAMEBUFFER,re);let ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await su(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.deleteBuffer(Ut),F.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,q=0){let H=Math.pow(2,-q),G=Math.floor(v.image.width*H),mt=Math.floor(v.image.height*H),Tt=D!==null?D.x:0,dt=D!==null?D.y:0;O.setTexture2D(v,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Tt,dt,G,mt),u.unbindTexture()},this.copyTextureToTexture=function(v,D,q=null,H=null,G=0,mt=0){let Tt,dt,lt,Ct,zt,Yt,Ut,re,ve,Me=v.isCompressedTexture?v.mipmaps[mt]:v.image;if(q!==null)Tt=q.max.x-q.min.x,dt=q.max.y-q.min.y,lt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,zt=q.min.y,Yt=q.isBox3?q.min.z:0;else{let be=Math.pow(2,-G);Tt=Math.floor(Me.width*be),dt=Math.floor(Me.height*be),v.isDataArrayTexture?lt=Me.depth:v.isData3DTexture?lt=Math.floor(Me.depth*be):lt=1,Ct=0,zt=0,Yt=0}H!==null?(Ut=H.x,re=H.y,ve=H.z):(Ut=0,re=0,ve=0);let Vt=yt.convert(D.format),Se=yt.convert(D.type),gt;D.isData3DTexture?(O.setTexture3D(D,0),gt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(O.setTexture2DArray(D,0),gt=F.TEXTURE_2D_ARRAY):(O.setTexture2D(D,0),gt=F.TEXTURE_2D),u.activeTexture(F.TEXTURE0),u.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),u.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),u.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Be=u.getParameter(F.UNPACK_ROW_LENGTH),ne=u.getParameter(F.UNPACK_IMAGE_HEIGHT),ke=u.getParameter(F.UNPACK_SKIP_PIXELS),Ye=u.getParameter(F.UNPACK_SKIP_ROWS),sn=u.getParameter(F.UNPACK_SKIP_IMAGES);u.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),u.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),u.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),u.pixelStorei(F.UNPACK_SKIP_ROWS,zt),u.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Pn=v.isDataArrayTexture||v.isData3DTexture,ge=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let be=N.get(v),Qe=N.get(D),xe=N.get(be.__renderTarget),In=N.get(Qe.__renderTarget);u.bindFramebuffer(F.READ_FRAMEBUFFER,xe.__webglFramebuffer),u.bindFramebuffer(F.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let ei=0;ei<lt;ei++)Pn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,N.get(v).__webglTexture,G,Yt+ei),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,N.get(D).__webglTexture,mt,ve+ei)),F.blitFramebuffer(Ct,zt,Tt,dt,Ut,re,Tt,dt,F.DEPTH_BUFFER_BIT,F.NEAREST);u.bindFramebuffer(F.READ_FRAMEBUFFER,null),u.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||N.has(v)){let be=N.get(v),Qe=N.get(D);u.bindFramebuffer(F.READ_FRAMEBUFFER,Y),u.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let xe=0;xe<lt;xe++)Pn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.__webglTexture,G,Yt+xe):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,G),ge?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,mt,ve+xe):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,mt),G!==0?F.blitFramebuffer(Ct,zt,Tt,dt,Ut,re,Tt,dt,F.COLOR_BUFFER_BIT,F.NEAREST):ge?F.copyTexSubImage3D(gt,mt,Ut,re,ve+xe,Ct,zt,Tt,dt):F.copyTexSubImage2D(gt,mt,Ut,re,Ct,zt,Tt,dt);u.bindFramebuffer(F.READ_FRAMEBUFFER,null),u.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ge?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(gt,mt,Ut,re,ve,Tt,dt,lt,Vt,Se,Me.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(gt,mt,Ut,re,ve,Tt,dt,lt,Vt,Me.data):F.texSubImage3D(gt,mt,Ut,re,ve,Tt,dt,lt,Vt,Se,Me):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Ut,re,Tt,dt,Vt,Se,Me.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Ut,re,Me.width,Me.height,Vt,Me.data):F.texSubImage2D(F.TEXTURE_2D,mt,Ut,re,Tt,dt,Vt,Se,Me);u.pixelStorei(F.UNPACK_ROW_LENGTH,Be),u.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),u.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),u.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),u.pixelStorei(F.UNPACK_SKIP_IMAGES,sn),mt===0&&D.generateMipmaps&&F.generateMipmap(gt),u.unbindTexture()},this.initRenderTarget=function(v){N.get(v).__webglFramebuffer===void 0&&O.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?O.setTextureCube(v,0):v.isData3DTexture?O.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?O.setTexture2DArray(v,0):O.setTexture2D(v,0),u.unbindTexture()},this.resetState=function(){K=0,$=0,it=null,u.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ex=new ki(-1,1,1,-1,0,1),bc=class extends ln{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},Ax=new bc,Si=class{constructor(t){this._mesh=new Ae(Ax,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ex)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Es=class extends dn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Si(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pr=class extends dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Uo=class extends dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Gt);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Es(Ts),this.copyPass.material.blending=xn,this.timer=new cr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pr!==void 0&&(a instanceof Pr?n=!0:a instanceof Uo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ir={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Oo=class extends dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=jn.clone(Ir.uniforms),this.material=new gs({name:Ir.name,uniforms:this.uniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader}),this._fsQuad=new Si(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bo=class extends dn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ou={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var As=class i extends dn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,a,{type:Fe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Re(r,a,{type:Fe});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Re(r,a,{type:Fe});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Ou;this.highPassUniforms=jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone(Ts.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:Ts.vertexShader,fragmentShader:Ts.fragmentShader,premultipliedAlpha:!0,blending:zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new te,this._oldClearAlpha=1,this._basic=new Bi,this._fsQuad=new Si(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};As.BlurDirectionX=new Gt(1,0);As.BlurDirectionY=new Gt(0,1);var Ec=[251,248,240],Cx=20,Rx="rgba(22, 20, 26, 0.92)",Px="-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";function Cs(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ix(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i})}function Lx(i,t,e){let n=new Int32Array(t*e).fill(-1),s=[],r=(c,f)=>{let d=c%t,h=(c-d)/t;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){let y=d+x,m=h+p;y>=0&&m>=0&&y<t&&m<e&&f(m*t+y)}},a=-1,o=0;for(let c=0,f=0;c<i.length;c++){if(i[c]<24||n[c]>=0)continue;let d=0;for(n[c]=f,s.push(c);s.length;)d++,r(s.pop(),h=>{n[h]<0&&i[h]>=24&&(n[h]=f,s.push(h))});d>o&&(o=d,a=f),f++}let l=new Uint8Array(t*e);for(let c=0;c<l.length;c++)n[c]===a&&r(c,f=>l[f]=1);return l}var wc=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Dx(i,[t,e]=[0,0]){let n=Cs(24,24).getContext("2d",{willReadFrequently:!0});n.drawImage(i,t+8,e+8,24,24,0,0,24,24);let s=n.getImageData(0,0,24,24).data,r=[0,0,0];for(let a=0;a<s.length;a+=4)for(let o=0;o<3;o++)r[o]+=s[a+o];return r.map(a=>a/(s.length/4))}function Nx(i,t,e){let n=[[],[],[]];for(let s=0;s<e;s++)for(let r=0;r<t;r++){if(r>=2&&r<t-2&&s>=2&&s<e-2)continue;let a=(s*t+r)*4;for(let o=0;o<3;o++)n[o].push(i[a+o])}return n.map(s=>(s.sort((r,a)=>r-a),s[s.length>>1]))}function Ux(i,t,e,{from:[n,s,r,a],largest:o,use:l,cutRange:c,clip:f},d){let h=Cs(r,a),p=Cs(r,a),x=h.getContext("2d",{willReadFrequently:!0}),y=p.getContext("2d",{willReadFrequently:!0});x.drawImage(i,n,s,r,a,0,0,r,a),y.drawImage(t,n,s,r,a,0,0,r,a);let m=x.getImageData(0,0,r,a),g=y.getImageData(0,0,r,a),w=l==="edge"?Nx(m.data,r,a):e,P=null;if(l==="lift"&&!d&&(l="art"),l==="lift"){let S=Cs(r,a).getContext("2d",{willReadFrequently:!0});S.drawImage(d,n,s,r,a,0,0,r,a),P=S.getImageData(0,0,r,a).data}let M=new Uint8Array(r*a);for(let S=0;S<M.length;S++){let C=S*4;if(P)M[S]=P[C];else if(l==="pearl")M[S]=g.data[C+1];else if(l==="edge"){let _=Math.hypot(m.data[C]-w[0],m.data[C+1]-w[1],m.data[C+2]-w[2]);M[S]=255*wc(c?.[0]??18,c?.[1]??58,_)}else if(M[S]=Math.max(g.data[C],g.data[C+1]),l==="art"){let _=Math.hypot(m.data[C]-e[0],m.data[C+1]-e[1],m.data[C+2]-e[2]);M[S]=Math.max(M[S],255*wc(14,50,_))}}let A=o?Lx(M,r,a):null;for(let S=0;S<M.length;S++){let C=A&&!A[S]?0:M[S];if(f?.shape==="ellipse"){let _=f.at?.[0]??.5,T=f.at?.[1]??.5,k=f.radius?.[0]??.46,L=f.radius?.[1]??.46,I=S%r+.5,z=Math.floor(S/r)+.5,Y=Math.hypot((I/r-_)/k,(z/a-T)/L);C=Math.min(C,255*(1-wc(.94,1.04,Y)))}m.data[S*4+3]=C,g.data[S*4+3]=C}return x.putImageData(m,0,0),y.putImageData(g,0,0),{print:h,masks:p,w:r,h:a}}function ko(i,t,e){let n=Cs(i,t),s=Cs(i,t),r=n.getContext("2d",{willReadFrequently:!0}),a=s.getContext("2d",{willReadFrequently:!0});return r.fillStyle=`rgb(${e.join(",")})`,r.fillRect(0,0,i,t),a.fillStyle=`rgb(0, 0, ${Cx})`,a.fillRect(0,0,i,t),{print:n,masks:s,pg:r,mg:a,w:i,h:t}}function Fx(i){let e=Math.max(0,Math.round(i.w*.12)),n=Math.max(0,Math.round(i.h*.12)),s=i.pg.getImageData(e,n,8,8).data,r=[0,0,0];for(let o=0;o<s.length;o+=4)for(let l=0;l<3;l++)r[l]+=s[o+l];let a=s.length/4;return r.map(o=>o/a)}var Ox=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Bu=i=>i[0]*.299+i[1]*.587+i[2]*.114;function ku(i,t,e){if(Bu(t)<120)return;let n=Fx(i);if(Bu(n)<90)return;let s=t.map((l,c)=>Math.min(1.55,Math.max(.55,l/Math.max(1,n[c])))),r=i.pg.getImageData(0,0,i.w,i.h),a=r.data,o=46;for(let l=0;l<a.length;l+=4){let c=a[l]-n[0],f=a[l+1]-n[1],d=a[l+2]-n[2],h=Ox(o,0,Math.sqrt(c*c+f*f+d*d))*e;if(!(h<=.004))for(let p=0;p<3;p++){let x=Math.min(255,a[l+p]*s[p]);a[l+p]=a[l+p]*(1-h)+x*h}}i.pg.putImageData(r,0,0)}var Tc=i=>[i.from.join(),i.largest,i.use,i.cutRange?.join()??"",JSON.stringify(i.clip??null)].join(" ");function zu(i,t,e=[]){for(let n of e){let s=t.get(Tc(n)),r=n.width*i.w,a=r*s.h/s.w,o=n.at[0]*i.w-r/2,l=n.at[1]*i.h-a/2;for(let[c,f]of[[i.pg,s.print],[i.mg,s.masks]])c.save(),c.translate(o+r/2,l+a/2),n.turn&&c.rotate(n.turn*Math.PI/180),n.flip&&c.scale(-1,1),c.drawImage(f,-r/2,-a/2,r,a),c.restore()}}var Bx=/[\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/,Hu=i=>Bx.test(i);function kx(i,t,{font:e,size:n,middle:s}){let r=n*(t.some(Hu)?1.34:1.18),a=i.h*s-(t.length-1)*r/2,o=i.pg;o.save(),o.font=e,o.textAlign="center",o.textBaseline="middle",o.fillStyle=Rx,t.forEach((l,c)=>{o.save(),o.translate(i.w/2+Math.sin(c*1.7+.6)*n*.12,a+c*r),o.rotate(Math.sin(c*2.3+i.w)*.018),o.fillText(l,0,0),o.restore()}),o.restore()}function Vu(i,t,e,n,s,r=.72){let a=i.pg,o={christmas:["#78907d","#bd8d62"],birthday:["#d99b91","#c59b58"],newyear:["#a74d42","#c79b53"],rose:["#aa6e70","#c39b69"],garden:["#829476","#c99582"],moon:["#7888a2","#c5a86f"],gold:["#9b895e","#c5a86f"]},[l,c]=o[t]||o.garden;if(a.save(),a.translate(e,n),a.globalAlpha=r,a.lineWidth=Math.max(1,s*.035),a.lineCap="round",a.lineJoin="round",t==="moon")a.fillStyle=c,a.beginPath(),a.arc(0,0,s*.42,-.95,2.18),a.arc(s*.18,-s*.11,s*.39,2.3,-.78,!0),a.fill(),[[-.58,-.55],[.62,-.3],[.53,.52],[-.62,.42]].forEach(([f,d])=>{a.beginPath(),a.moveTo(f*s,d*s-s*.08),a.lineTo(f*s,d*s+s*.08),a.moveTo(f*s-s*.08,d*s),a.lineTo(f*s+s*.08,d*s),a.strokeStyle=l,a.stroke()});else if(t==="newyear")[-.36,.36].forEach(f=>{a.strokeStyle=c,a.beginPath(),a.moveTo(f*s,-s*.72),a.lineTo(f*s,-s*.35),a.stroke(),a.fillStyle="#b5483d",a.beginPath(),a.ellipse(f*s,0,s*.22,s*.34,0,0,Math.PI*2),a.fill(),a.strokeStyle=c,a.beginPath(),a.moveTo(f*s,-s*.34),a.lineTo(f*s,s*.35),a.moveTo(f*s,-s*.12),a.lineTo(f*s-s*.12,-s*.02),a.moveTo(f*s,-s*.12),a.lineTo(f*s+s*.12,-s*.02),a.stroke()});else if(t==="birthday")a.strokeStyle=l,a.fillStyle=c,[-.36,0,.36].forEach((f,d)=>{let h=d===1?.63:.43;a.beginPath(),a.moveTo(f*s,s*.25),a.lineTo(f*s,-h*s),a.stroke(),a.beginPath(),a.ellipse(f*s,-h*s-s*.09,s*.11,s*.15,0,0,Math.PI*2),a.fill()}),a.fillStyle=l,a.fillRect(-s*.48,s*.3,s*.96,s*.18),a.fillStyle=c,a.fillRect(-s*.39,s*.48,s*.78,s*.17);else if(t==="christmas"){a.strokeStyle=l,a.beginPath(),a.moveTo(0,-s*.62),a.lineTo(0,s*.58),a.stroke();for(let f=0;f<4;f++){let d=-s*.42+f*s*.25,h=s*(.18+f*.075);a.beginPath(),a.moveTo(0,d),a.lineTo(-h,d+s*.16),a.moveTo(0,d),a.lineTo(h,d+s*.16),a.stroke()}a.fillStyle=c,[[-.35,.42],[.3,.28],[0,.52]].forEach(([f,d])=>{a.beginPath(),a.arc(f*s,d*s,s*.075,0,Math.PI*2),a.fill()})}else if(t==="rose"||t==="garden"){a.strokeStyle=l,a.beginPath(),a.moveTo(0,s*.62),a.quadraticCurveTo(s*.1,0,0,-s*.18),a.stroke(),[-.18,.18].forEach((d,h)=>{a.beginPath(),a.ellipse(d*s,s*(h?.28:.05),s*.22,s*.09,d,0,Math.PI*2),a.fillStyle=l,a.fill()});let f=t==="rose"?5:6;for(let d=0;d<f;d++){let h=d*Math.PI*2/f;a.beginPath(),a.ellipse(Math.cos(h)*s*.18,-s*.36+Math.sin(h)*s*.18,s*.13,s*.2,h,0,Math.PI*2),a.fillStyle=d%2?c:l,a.fill()}a.fillStyle=c,a.beginPath(),a.arc(0,-s*.36,s*.08,0,Math.PI*2),a.fill()}else{a.strokeStyle=l,a.beginPath(),a.moveTo(0,s*.6),a.quadraticCurveTo(s*.15,0,0,-s*.6),a.stroke();for(let f=0;f<5;f++){let d=s*(.4-f*.2);[-1,1].forEach(h=>{a.beginPath(),a.ellipse(h*s*.2,d,s*.24,s*.1,h*.5,0,Math.PI*2),a.fillStyle=l,a.fill()})}}a.restore()}function Gu(i,t,e,n,s,r="rgba(88,70,58,.82)"){if(!t)return;let a=i.pg;a.save(),a.font=`500 ${n}px ${e}`,a.textAlign="center",a.textBaseline="middle",a.fillStyle=r,a.fillText(t,i.w/2,s,i.w*.78),a.restore()}function zx(i,t,e,n){let s=i.pg,r=i.w*.8,a=i.h*.47,o=n*.03,l=t.replace(/\r/g,"").trim().split(`
`),c=/^[，。、；：！？）」』】…·,.!?;:)\]]$/,f=()=>{let m=[];for(let g of l){let w="";for(let P of g.split(/\s+/).filter(Boolean)){let M=w?`${w} ${P}`:P;if(s.measureText(M).width<=r){w=M;continue}w&&m.push(w),w="";for(let A of P)s.measureText(w+A).width>r&&w&&!c.test(A)&&(m.push(w),w=""),w+=A}m.push(w)}return m};s.save();let d=n*.088,h=l.some(Hu);if(h){s.font=`500 ${d}px ${e}`;let m=0;for(let g of l)m=Math.max(m,s.measureText(g).width);m>r&&(d=Math.max(o,d*r/m))}let p=h?1.34:1.18,x;for(;s.font=`500 ${d}px ${e}`,x=f(),!(x.length*d*p<=a||d<=o);)d=Math.max(o,d*.94);s.restore();let y=Math.max(1,Math.floor(a/(d*p)));return x.length>y&&(x=[...x.slice(0,y-1),`${x[y-1]}\u2026`]),{lines:x,size:d}}function Vx(i,t){let[e,n]=t.insert.size,s=i.pg;s.save(),s.shadowColor="rgba(48, 36, 28, 0.3)",s.shadowBlur=t.w*.018,s.shadowOffsetY=t.w*.006,s.fillStyle=`rgb(${t.paper.join(",")})`,s.fillRect((1-e)/2*t.w,(1-n)/2*t.h,e*t.w,n*t.h),s.restore()}function Gx(i,t,e){if(!e.length)return;let n=i.pg,s=t.w*.019,[r,a,o]=t.paper;n.save(),n.font=`500 ${s}px ${Px}`,n.textAlign="center",n.textBaseline="middle",n.fillStyle=.299*r+.587*a+.114*o<110?"rgba(255, 252, 246, 0.6)":"rgba(40, 32, 36, 0.55)",e.forEach((l,c)=>n.fillText(l,t.w/2,t.h*.76+c*s*1.7)),n.restore()}async function Wu(i,t,e,n,s){let r=i.body?{...i,w:i.body[2],h:i.body[3]}:i,a=r.motifs||{};try{await document.fonts.load(`500 ${r.w*.088}px ${n.hand}`,r.letter||"A\u4E2D")}catch{}let o=Dx(t,i.body),l=r.insideArt?await Ix(r.insideArt).catch(()=>null):null,c=new Map;for(let w of Object.values(a))for(let P of w)c.has(Tc(P))||c.set(Tc(P),Ux(t,e,o,P,s));let f=ko(r.w,r.h,r.paper);l?f.pg.drawImage(l,0,0,l.width/2,l.height,0,0,f.w,f.h):Vu(f,r.motifTheme,r.w*.5,r.h*.48,r.w*.27,.56);let d=ko(r.w,r.h,r.paper);zu(d,c,a.right),Vx(d,r);let h=ko(Math.round(r.insert.size[0]*r.w),Math.round(r.insert.size[1]*r.h),Ec);l?h.pg.drawImage(l,l.width/2,0,l.width/2,l.height,0,0,h.w,h.h):Vu(h,r.motifTheme,h.w*.5,h.h*.91,h.w*.08,.78),l&&r.paperTint&&(ku(f,r.paper,.9),ku(h,r.paper,.85)),Gu(h,r.recipient?`\u81F4 ${r.recipient}`:"",n.hand,r.w*.057,h.h*.16);let{lines:p,size:x}=r.letter!=null?zx(h,r.letter,n.hand,r.w):{lines:r.message,size:r.w*.088};kx(h,p,{font:`500 ${x}px ${n.hand}`,size:x,middle:r.insert.messageAt??.52}),Gu(h,r.sender?`\u2014\u2014 ${r.sender}`:"",n.hand,r.w*.05,h.h*.8);let y=ko(r.w,r.h,r.paper);zu(y,c,a.back);let m=[];Gx(y,r,r.back??[]);let g=({print:w,masks:P})=>({print:w,masks:P});return{left:g(f),right:g(d),back:g(y),insert:g(h),links:m}}var Ac=["#e2434b","#ef7a6b","#f2a2a6","#d24d66","#f5b5a8","#c7343f"],Vo=Ac.length;function Hx(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zo(i,t,e,n){i.beginPath(),i.moveTo(t,e+n*.92),i.bezierCurveTo(t-n*1.15,e+n*.22,t-n*1.08,e-n*.9,t-n*.5,e-n*.84),i.bezierCurveTo(t-n*.16,e-n*.8,t,e-n*.5,t,e-n*.38),i.bezierCurveTo(t,e-n*.5,t+n*.16,e-n*.8,t+n*.5,e-n*.84),i.bezierCurveTo(t+n*1.08,e-n*.9,t+n*1.15,e+n*.22,t,e+n*.92),i.closePath()}function Lr(i,t){let e=parseInt(i.slice(1),16);return`rgb(${[e>>16,e>>8&255,e&255].map(s=>Math.round(t>0?s+(255-s)*t:s*(1+t))).join(",")})`}function Xu(){let i=Ac.length,t=()=>{let c=document.createElement("canvas");return c.width=72*i,c.height=72,c},e=t(),n=t(),s=t(),r=e.getContext("2d"),a=n.getContext("2d"),o=s.getContext("2d");for(let c of[a,o])c.fillStyle="#000",c.fillRect(0,0,72*i,72);let l=Hx(1225);return Ac.forEach((c,f)=>{let d=72*f+36,h=72/2+2,p=72*.34;r.fillStyle=c,r.fillRect(72*f,0,72,72),r.save(),zo(r,d,h,p),r.clip();let x=r.createRadialGradient(d-p*.5,h-p*.5,1,d-p*.3,h-p*.2,p*1.6);x.addColorStop(0,Lr(c,.32)),x.addColorStop(.55,c),x.addColorStop(1,Lr(c,-.32)),r.fillStyle=x,r.fillRect(72*f,0,72,72),r.lineCap="round";for(let y=0;y<46;y++){let m=l()*Math.PI*2,g=p*(.15+.85*Math.sqrt(l())),w=d+Math.cos(m)*g,P=h-p*.15+Math.sin(m)*g*.95,M=p*(.18+.3*l()),A=m+Math.PI/2+(l()-.5)*.5;r.strokeStyle=Lr(c,(l()-.45)*.42),r.globalAlpha=.55+.4*l(),r.lineWidth=1.6+2.4*l(),r.beginPath(),r.moveTo(w-Math.cos(A)*M/2,P-Math.sin(A)*M/2),r.quadraticCurveTo(w+Math.cos(m)*2,P+Math.sin(m)*2,w+Math.cos(A)*M/2,P+Math.sin(A)*M/2),r.stroke()}for(let y=0;y<5;y++)r.globalAlpha=.5+.4*l(),r.fillStyle=Lr(c,.75),r.beginPath(),r.ellipse(d-p*(.35+.3*l()),h-p*(.45+.2*l()),1.2+2*l(),.8+l(),-.6,0,Math.PI*2),r.fill();r.restore(),r.globalAlpha=.6,r.strokeStyle=Lr(c,-.22),r.lineWidth=1.6,zo(r,d,h,p),r.stroke(),r.globalAlpha=1,a.fillStyle="rgb(0, 210, 255)",zo(a,d,h,p),a.fill(),o.fillStyle="#ff0000",o.strokeStyle="#ff0000",o.lineWidth=1.5,zo(o,d,h,p),o.fill(),o.stroke()}),{print:e,fx:n,lift:s}}var De=Math.PI*2,Rs=6,Cc=24,Rc=18,Pc=20,Dr=(i,t,e)=>Math.min(e,Math.max(t,i)),$u=i=>Dr(i,0,1),vn=(i,t,e)=>i+(t-i)*e,kn=(i,t,e)=>{let n=$u((e-i)/(t-i));return n*n*(3-2*n)},Ic=i=>1-Math.pow(1-i,3),Wx=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,bi=i=>i*Math.PI/180,qu=(i,t,[e,n,s,r])=>((i-e)/s)**2+((t-n)/r)**2<1;function Xx(i){let t=2654435769;for(let e of i)t=Math.imul(t^e.charCodeAt(0),2246822507);return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qx(i){return i<0?0:i<.45?Ic(i/.45):i<.95?1:Math.max(0,1-Wx((i-.95)/1.75))}function Yx(i){return i<0||i>.4?0:i<.16?Math.sin(Math.PI*i/.16):i>.24?.55*Math.sin(Math.PI*(i-.24)/.16):0}var Zx=i=>i<0||i>.2?0:Math.sin(Math.PI*i/.2),Yu=1.8,$x=i=>i<0||i>Yu?0:Math.sin(De*2.2*i)*Math.sin(Math.PI*i/Yu),Zu=4.5,Jx=i=>i<0||i>Zu?0:Math.sin(Math.PI*i/Zu);function ee(i,t,e,n,s,r){i[t*4]=e,i[t*4+1]=n,i[t*4+2]=s,i[t*4+3]=r}function Ju(i,{reduced:t=!1}={}){let e=i.w,n=i.h,s=i.live,r=Xx(i.slug),a=(Z,E)=>vn(Z,E,r()),o=t?.55:1,l=t?.5:1,c=Z=>Z/e,f=Z=>1-Z/n,d=([Z,E,St,Nt])=>[Z/e,1-(E+Nt)/n,St/e,Nt/n],h=Z=>Z/n,p=Z=>1-Z/n,x=0,y=(s.glows||[]).map(Z=>({...Z,phase:r()*De,turn:r()*De,since:-10,size:0,next:Z.flare?2.2+r()*Z.flare.every*.6:1/0,hover:0,env:0}));function m(Z,E){if(Z.kind==="flame"){let St=.06*Math.sin(13.1*E+Z.phase)+.05*Math.sin(7.7*E+2*Z.phase)+.04*Math.sin(23.3*E),Nt=Math.pow(Math.max(0,Math.sin(.53*E+Z.phase)),12);return(.88+St)*(1-.22*Nt)}return Z.kind==="breathe"?.78+.2*Math.sin(.8*E+Z.phase):1}let g=Object.entries(s.movers||{}).map(([Z,E])=>{let St=E.react??"spring",[Nt,Ht]=St==="jiggle"?[170,8]:[28,3.2],tt=E.tip?[(E.pivot[0]+E.tip[0])/2,(E.pivot[1]+E.tip[1])/2]:[E.area[0],E.area[1]],ae=E.tip?Math.hypot(E.tip[0]-E.pivot[0],E.tip[1]-E.pivot[1])/2+E.width:Math.max(E.area[2],E.area[3]);return{name:Z,...E,react:St,k:Nt,c:Ht,phase:r()*De,spring:{x:0,v:0},sign:1,twitchNext:E.twitch?a(E.twitch[1],E.twitch[2])*.5:1/0,twitchSince:-10,twitchSign:1,blinkNext:E.blink?a(...E.blink):1/0,blinkSince:-10,waveSince:-10,sighSince:-10,boost:0,ripple:0,mid:tt,span:ae,arm:[h(tt[0])-h(E.pivot[0]),p(tt[1])-p(E.pivot[1])],patch:E.tip?[h(E.tip[0]),p(E.tip[1]),E.width/n,-1]:[h(E.area[0]),p(E.area[1]),E.area[2]/n,E.area[3]/n],move:{angle:0,sx:1,sy:1,dx:0,dy:0}}}),w=new Map(g.map(Z=>[Z.name,Z]));function P(Z){if(Z.react==="twitch")Z.twitchSince=x,Z.twitchSign=-Z.twitchSign;else if(Z.react==="blink")Z.blinkSince=x;else if(Z.react==="wave")Z.waveSince=x;else if(Z.react==="sigh")Z.sighSince=x;else if(Z.react==="flutter")Z.boost=1;else{let E=Z.react==="jiggle"?(Z.kick??1)*1.6:bi(Z.kick??4)*Math.sqrt(Z.k);Z.spring.v=Dr(Z.spring.v+(Z.react==="jiggle"?E:Z.sign*E),-1.5*E,1.5*E),Z.sign=-Z.sign}}let M=s.taps||[],A=1/0,S=(s.notice||[]).map(Z=>({...Z,last:-10,inside:!1})),C=(s.lifted||[]).map(Z=>({...Z,home:d(Z.box),at:[c(Z.box[0]+Z.box[2]/2),f(Z.box[1]+Z.box[3]/2)],phase:r()*De,next:Z.twinkle?a(.5,4):1/0,since:-10,env:0})),_=s.smoke&&{...s.smoke,home:d(s.smoke.box),puffs:Array.from({length:s.smoke.max},()=>({born:-100,phase:0,wx:0})),last:-100},T=s.leaves&&{...s.leaves,home:d(s.leaves.box),falling:Array.from({length:s.leaves.max},()=>({born:-100,on:!1})),next:a(...s.leaves.every)*.5},k=C.length+(_?_.max:0)+(T?T.max:0),L=s.snow&&{...s.snow,flakes:Array.from({length:s.snow.count},()=>({})),dropped:Array.from({length:Rc},()=>({born:-100,life:0})),next:0};function I(Z,E){let{area:St,size:Nt,fall:Ht,lift:tt}=L,ae=r();Object.assign(Z,{x:St[0]+r()*St[2],y:E?St[1]+r()*St[3]:St[1]-r()*30,cell:Math.floor(r()*Rs),scale:vn(Nt[0],Nt[1],ae),lift:vn(tt[0],tt[1],ae),speed:vn(Ht[0],Ht[1],ae)*a(.85,1.15),sway:a(6,18),swayRate:a(.5,1.2),phase:r()*De,turn:a(-.3,.3)})}if(L)for(let Z of L.flakes)I(Z,!0);function z(Z){if(L)for(let[E,St]of Z)for(let Nt=0;Nt<3;Nt++){let Ht=L.dropped[L.next];L.next=(L.next+1)%Rc,Object.assign(Ht,{born:x+r()*.25,x:E+a(-14,14),y:St+a(-6,6),vx:a(-25,25),vy:a(10,50),cell:Math.floor(r()*Rs),scale:a(.4,.75),life:a(1.3,2),turn:a(-.3,.3)})}}let Y=Array.from({length:Pc},()=>({born:-100,life:0,wx:0})),V=0,K=M.some(Z=>Z.hearts)||!!s.floatingHearts,$=s.floatingHearts&&{...s.floatingHearts,next:a(.6,1.6)};function it([Z,E],St=5){for(let Nt=0;Nt<St;Nt++){let Ht=Y[V];V=(V+1)%Pc,Object.assign(Ht,{born:x+Nt*.12+r()*.08,x:Z+a(-28,28),y:E+a(-8,12),rise:a(55,90),drift:a(-14,14),sway:a(6,14),phase:r()*De,cell:Math.floor(r()*Vo),scale:a(.55,.85),life:a(2.4,3.4),wx:0})}}let st=s.fireflies&&{...s.fireflies,bugs:Array.from({length:s.fireflies.count},()=>({x:s.fireflies.area[0]+r()*s.fireflies.area[2],y:s.fireflies.area[1]+r()*s.fireflies.area[3],phase:r()*De,period:a(2.2,4.2),wander:a(.6,1.4)}))},ft=Array.from({length:Cc},()=>({born:-100,life:0})),vt=0;function bt(Z,E,{vx:St=0,vy:Nt=0,life:Ht=1,size:tt=.024,color:ae=[1,.9,.6],rise:F=!1,points:qt=.8}){let kt=ft[vt];return vt=(vt+1)%Cc,Object.assign(kt,{born:x,x:Z,y:E,vx:St,vy:Nt,life:Ht,size:tt,color:ae,rise:F,points:qt,phase:r()*De}),kt}function Qt(Z){let E=Z.kind==="flame";for(let St=0;St<(E?10:14);St++){let Nt=E?-Math.PI/2+a(-.9,.9):r()*De,Ht=E?a(40,110):a(120,300),tt=bt(Z.at[0]+Math.cos(Nt)*Z.r*.4,Z.at[1]+Math.sin(Nt)*Z.r*.4,{vx:Math.cos(Nt)*Ht,vy:Math.sin(Nt)*Ht,life:a(.8,1.5),size:a(.016,.03),color:Z.color,rise:E,points:E?.2:.8});tt.born+=r()*(E?.5:.12)}}let ie=s.shooting&&{...s.shooting,next:a(...s.shooting.every)*.6,star:null},jt=y.filter(Z=>Z.glint),et=C.filter(Z=>Z.twinkle),ut=(s.twinkles?.at||[]).map(([Z,E])=>({x:Z,y:E,since:-10,next:a(.3,s.twinkles.every?.[1]??5),turn:r()*De})),ht=jt.length+et.length+ut.length+(st?st.bugs.length:0)+Cc+(ie?1:0),Ot={drift:0,down:0,flurry:0},xt=[0,0],Rt=null,de=[],$t=(Z,E)=>y.findIndex(St=>St.tap&&Math.hypot(Z-St.tap[0],E-St.tap[1])<St.tap[2]),he=(Z,E)=>M.find(St=>qu(Z,E,St.area));function le(Z,E,St,Nt={}){x=E;let Ht=Z;Z*=o;let tt=!!Nt.still;Rt=Nt.at||null;for(let u of[0,1]){let R=Rt?Dr(Nt.vel?.[u]??0,-2400,2400):0,N=Math.abs(R)>Math.abs(xt[u])?10:2.2;xt[u]+=(R-xt[u])*(1-Math.exp(-Ht*N))}if(E>A){A=1/0;for(let u of s.greet||[])w.get(u)&&P(w.get(u))}for(let u of S){let R=!!Rt&&qu(Rt[0],Rt[1],u.area);if(R&&!u.inside&&E-u.last>(u.every??1.5)){u.last=E;for(let N of u.kick)w.get(N)&&P(w.get(N))}u.inside=R}let ae=Rt?$t(Rt[0],Rt[1]):-1;for(y.forEach((u,R)=>{E>u.next&&(u.since=E,u.size=u.flare.size,u.next=E+u.flare.every*a(.75,1.3)),u.env=qx(E-u.since)*u.size,u.hover=vn(u.hover,R===ae?1:0,1-Math.exp(-Z*6)),u.turn+=Z*(.05+.3*u.env)});de.length;){let u=y[de.shift()];u.since=E,u.size=Math.max(1.1,u.flare?.size??1.1),u.flare&&(u.next=Math.max(u.next,E+u.flare.every*.8)),Qt(u)}y.forEach((u,R)=>{let N=m(u,E)*(u.level??1)+.25*u.hover,O=u.env;St.glow.at[R].set(c(u.at[0]),f(u.at[1]),u.r*(1+.7*O)/n,u.reach/n),St.glow.col[R].set(u.color[0],u.color[1],u.color[2],u.rays||0),St.glow.light[R].set((u.rake??1)*(N+.2*O),(u.halo??.5)*(N+.9*O),(u.emit??1)*(N+.45*O),u.twinkle??0),St.glow.warm[R].set((u.wash??0)*(1+4*O),u.rays?(u.raysIdle??.12)+(u.rayLight??.9)*O:0,u.turn,0)}),g.forEach((u,R)=>{let N=Rt?Math.exp(-((Math.hypot(Rt[0]-u.mid[0],Rt[1]-u.mid[1])/(u.span*1.6))**2)):0,O=(u.wind??0)*(.2+.8*N),Q=xt[0]/n*O,rt=-xt[1]/n*O,W=Math.max(Math.hypot(u.arm[0],u.arm[1]),.03),J=(u.arm[0]*rt-u.arm[1]*Q)/W;u.twitch&&E>u.twitchNext&&(u.twitchSince=E,u.twitchSign=r()<.5?-1:1,u.twitchNext=E+a(u.twitch[1],u.twitch[2])),u.blink&&E>u.blinkNext&&(u.blinkSince=E,u.blinkNext=E+a(...u.blink));let ct=u.spring,Dt=u.react==="jiggle"?0:Dr(J*.8,-1,1)*bi(u.kick??4);ct.v+=(-u.k*(ct.x-Dt)-u.c*ct.v)*Ht,ct.x+=ct.v*Ht,u.boost*=Math.exp(-Ht*.9);let ot=u.move;if(ot.angle=0,ot.sx=1,ot.sy=1,ot.dx=0,ot.dy=0,u.sway){let At=De*u.sway[1]*E+u.phase;ot.angle+=bi(u.sway[0])*l*(Math.sin(At)+.35*Math.sin(2.3*At+u.phase))/1.35}if(u.drift&&(ot.dx+=u.drift[0]/n*l*Math.sin(De*u.drift[1]*E+u.phase)),u.twitch&&(ot.angle+=bi(u.twitch[0])*u.twitchSign*Yx(E-u.twitchSince)),u.react==="wave"&&(ot.angle+=bi(u.kick??18)*$x(E-u.waveSince)),u.react==="jiggle"?(ot.sy*=1-.1*ct.x,ot.sx*=1+.06*ct.x):ot.angle+=ct.x,u.breathe){let At=1+1.8*Jx(E-u.sighSince),Bt=u.breathe[0]*At*Math.sin(De*u.breathe[1]*E+u.phase);ot.sy*=1+Bt,ot.sx*=1-Bt*.3}if(u.blink&&(ot.sy*=1-.85*Zx(E-u.blinkSince)),u.flicker){let At=u.flicker*(.55*Math.sin(17.3*E+u.phase)+.3*Math.sin(29.1*E)+.15*Math.sin(41.7*E+2*u.phase));ot.sy*=1+At,ot.sx*=1-At*.4,ot.angle+=bi(5)*Math.sin(7.9*E+u.phase)*l}let pt=0;if(u.flutter){let At=Dr(Math.hypot(Q,rt)*1.5,0,1.5);pt=u.flutter[0]*l*(1+1.6*u.boost+At),u.ripple=(u.ripple+Ht*De*u.flutter[1]*(1+.8*u.boost+.6*At))%(De*64)}St.move.a[R].set(h(u.pivot[0]),p(u.pivot[1]),ot.angle,u.cut?1:0),St.move.b[R].set(...u.patch),St.move.c[R].set(ot.sx,ot.sy,ot.dx,ot.dy),St.move.d[R].set(u.soft??.35,pt/n,u.ripple,-bi(u.flutter?.[2]??0))});let F=St.layers.print,qt=0;for(let u of C){E>u.next&&(u.since=E,u.next=E+a(2.5,7));let R=E-u.since;u.env=R<1.2?Math.pow(Math.sin(Math.PI*R/1.2),2):0;let[N,O]=u.at,Q=0,rt=1,W=u.ride&&w.get(u.ride);if(W){let J=W.move,ct=N*(e/n)-h(W.pivot[0]),Dt=O-p(W.pivot[1]),ot=ct*J.sx,pt=Dt*J.sy,At=Math.cos(J.angle),Bt=Math.sin(J.angle);N=(h(W.pivot[0])+ot*At-pt*Bt+J.dx)*(n/e),O=p(W.pivot[1])+ot*Bt+pt*At+J.dy,Q=J.angle,rt=(J.sx+J.sy)/2}ee(F.home,qt,...u.home),ee(F.at,qt,N,O,rt,Q),ee(F.look,qt,(u.lift??.008)+(u.bob??.002)*Math.sin(.9*E+u.phase),1,.7*u.env,1),qt++}if(_){if(E-_.last>_.every){let u=_.puffs.reduce((R,N)=>R.born<N.born?R:N);Object.assign(u,{born:E,phase:r()*De,kick:a(.8,1.2),wx:0}),_.last=E}for(let u of _.puffs){let R=E-u.born,N=R/_.life;if(N<0||N>1){ee(F.look,qt++,0,0,0,1);continue}u.wx+=xt[0]*.14*Z;let O=_.from[0]+_.drift[0]*R*u.kick+_.curl*R*R+5*Math.sin(1.3*R+u.phase)+u.wx,Q=_.from[1]+_.drift[1]*R,rt=kn(0,.08,N)*(1-kn(.5,1,N))*.95;ee(F.home,qt,..._.home),ee(F.at,qt,c(O),f(Q),vn(_.size[0],_.size[1],Ic(N)),.12*Math.sin(.8*R+u.phase)),ee(F.look,qt,vn(_.lift[0],_.lift[1],N),rt,0,1),qt++}}if(T){if(E>T.next){let u=T.falling.find(R=>!R.on);if(u){let[R,N]=T.from[Math.floor(r()*T.from.length)];Object.assign(u,{on:!0,born:E,x0:R,y0:N,wx:0,phase:r()*De,spin:a(1.6,2.6),sway:a(24,46),drift:a(-10,14),scale:a(...T.size)})}T.next=E+a(...T.every)}for(let u of T.falling){let R=E-u.born,N=u.y0+T.fall*R;if(!u.on||N>T.to){u.on=!1,ee(F.look,qt++,0,0,0,1);continue}u.wx+=xt[0]*.25*Z;let O=u.x0+u.sway*Math.sin(1.4*R+u.phase)+u.drift*R+u.wx,Q=Math.cos(u.spin*R+u.phase),rt=Math.sign(Q||1)*Math.max(.14,Math.abs(Q)),W=$u((N-u.y0)/(T.to-u.y0));ee(F.home,qt,...T.home),ee(F.at,qt,c(O),f(N),u.scale,.45+.55*Math.sin(1.1*R+u.phase*.7)),ee(F.look,qt,vn(.03,.01,W),kn(0,.35,R)*(1-kn(.82,1,W)),0,rt),qt++}}if(L){let u=St.layers.snow,[,R,,N]=L.area;L.flakes.forEach((O,Q)=>{tt||(O.y+=O.speed*Z+xt[1]*.08*Z,O.x+=Math.cos(O.swayRate*E+O.phase)*O.sway*Z+xt[0]*.2*Z),O.y>R+N&&I(O,!1);let rt=(O.y-R)/N;ee(u.home,Q,O.cell/Rs,0,1/Rs,1),ee(u.at,Q,c(O.x),f(O.y),O.scale,O.turn),ee(u.look,Q,O.lift,kn(0,.06,rt)*(1-kn(.88,1,rt)),0,1)}),L.dropped.forEach((O,Q)=>{let rt=L.flakes.length+Q,W=E-O.born;if(W<0||W>O.life){ee(u.look,rt,0,0,0,1);return}let J=O.x+O.vx*W,ct=O.y+O.vy*W+160*W*W;ee(u.home,rt,O.cell/Rs,0,1/Rs,1),ee(u.at,rt,c(J),f(ct),O.scale,O.turn+W),ee(u.look,rt,.02+.015*W,kn(0,.08,W)*(1-kn(O.life*.7,O.life,W)),0,1)})}if($&&!tt&&E>$.next){let[u,R,N,O]=$.area;it([u+r()*N,R+r()*O],1+Math.floor(r()*2)),$.next=E+a(...$.every||[1.2,2.6])}if(K){let u=St.layers.hearts;Y.forEach((R,N)=>{let O=E-R.born;if(O<0||O>R.life){ee(u.look,N,0,0,0,1);return}R.wx+=xt[0]*.15*Z;let Q=O/R.life,rt=O<.3?Ic(O/.3)*(1+.25*Math.sin(Math.PI*O/.3)):1,W=R.x+R.drift*O+R.sway*Math.sin(2.2*O+R.phase)+R.wx,J=R.y-R.rise*O;ee(u.home,N,R.cell/Vo,0,1/Vo,1),ee(u.at,N,c(W),f(J),R.scale*rt,.25*Math.sin(1.7*O+R.phase)),ee(u.look,N,vn(.012,.035,kn(0,.4,Q)),1-kn(.65,1,Q),0,1)})}St.snowfall&&(Ot.flurry*=Math.exp(-Z*.45),Ot.down+=Z*(1+1.6*Ot.flurry),Ot.drift+=Z*(xt[0]/n*22+.6*Ot.flurry*Math.sin(1.3*E)),St.snowfall.set(.3+.32*Ot.flurry,Ot.drift,Ot.down,0));let kt=St.glints,b=0;for(let u of jt){let R=m(u,E)*(u.level??1);ee(kt.at,b,c(u.at[0]),f(u.at[1]),u.glint.size*(.8+.5*u.env),u.turn*.25),ee(kt.glint,b,u.color[0],u.color[1],u.color[2],(u.glint.rest??.15)*R+1.1*u.env),ee(kt.shape,b,u.glint.points??1,.004,0,0),b++}for(let u of ut){E>u.next&&(u.since=E,u.next=E+a(...s.twinkles.every||[2,6]));let R=E-u.since,N=R<.9?Math.pow(Math.sin(Math.PI*R/.9),2):0;ee(kt.at,b,c(u.x),f(u.y),(s.twinkles.size??.045)*(.5+.5*N),u.turn+R*.6),ee(kt.glint,b,1,.95,.82,1.4*N),ee(kt.shape,b,1,.004,0,0),b++}for(let u of et)ee(kt.at,b,u.at[0],u.at[1],.05*(.6+.4*u.env),.3*Math.sin(u.phase)),ee(kt.glint,b,1,.93,.72,1.5*u.env),ee(kt.shape,b,1,(u.lift??.008)+.002,0,0),b++;if(st){let[u,R,N,O]=st.area;for(let Q of st.bugs){if(tt||(Q.x+=16*Math.sin(.37*Q.wander*E+Q.phase)*Z+xt[0]*.1*Z,Q.y+=(-7+11*Math.sin(.29*Q.wander*E+2*Q.phase))*Z),Rt&&!tt){let W=Q.x-Rt[0],J=Q.y-Rt[1],ct=Math.hypot(W,J);ct<110&&ct>.1&&(Q.x+=W/ct*(110-ct)*2.2*Z,Q.y+=J/ct*(110-ct)*2.2*Z)}Q.y<R-10&&(Q.y=R+O),Q.y>R+O+10&&(Q.y=R),Q.x<u&&(Q.x+=N),Q.x>u+N&&(Q.x-=N);let rt=Math.pow(Math.max(0,Math.sin(De*E/Q.period+Q.phase)),3);ee(kt.at,b,c(Q.x),f(Q.y),st.size*(.75+.4*rt),0),ee(kt.glint,b,st.color[0],st.color[1],st.color[2],.18+1.3*rt),ee(kt.shape,b,0,.03,1,0),b++}}for(let u of ft){let R=E-u.born;if(R<0||R>u.life){ee(kt.glint,b++,0,0,0,0);continue}let N=(1-Math.exp(-R*3))/3,O=u.x+u.vx*N+(u.rise?8*Math.sin(5*R+u.phase):0),Q=u.y+u.vy*N-(u.rise?30*R:0),rt=R/u.life,W=u.vx||u.vy?(1-rt)*(1-rt):Math.sin(Math.PI*rt);ee(kt.at,b,c(O),f(Q),u.size*(u.vx||u.vy?1-.5*rt:.6+.4*W),R*2),ee(kt.glint,b,vn(1,u.color[0],.6),vn(1,u.color[1],.6),vn(1,u.color[2],.6),1.6*W),ee(kt.shape,b,u.points,.03,0,0),b++}if(ie){if(E>ie.next&&!ie.star&&!tt){let[N,O,Q,rt]=ie.area,W=r()<.5,J=bi(a(18,34));ie.star={born:E,x:N+Q*(W?a(.05,.4):a(.6,.95)),y:O+rt*a(.05,.35),vx:(W?1:-1)*Math.cos(J)*520,vy:Math.sin(J)*520},ie.next=E+a(...ie.every)}let u=ie.star,R=u?E-u.born:-1;if(u&&R<.75){let N=R/.75;ee(kt.at,b,c(u.x+u.vx*R),f(u.y+u.vy*R),.07,Math.atan2(-u.vy,u.vx)),ee(kt.glint,b,1,.95,.85,1.4*Math.sin(Math.PI*N)),ee(kt.shape,b,0,.012,0,1)}else ie.star=null,ee(kt.glint,b,0,0,0,0);b++}}return{glows:y.length,movers:g.length,layers:{print:k,snow:L?L.count+Rc:0,hearts:K?Pc:0},glints:ht,snowfall:!!s.snowfall,step:le,hit(Z,E){return $t(Z,E)>=0||!!he(Z,E)},tap(Z,E){let St=$t(Z,E);if(St>=0){de.push(St);for(let Ht of y[St].kick||[])w.get(Ht)&&P(w.get(Ht));return!0}let Nt=he(Z,E);if(!Nt)return!1;for(let Ht of Nt.kick||[])w.get(Ht)&&P(w.get(Ht));Nt.hearts&&it(Nt.hearts),Nt.snow&&z(Nt.snow);for(let[Ht,tt]of Nt.sparkle||[])for(let ae=0;ae<7;ae++){let F=-Math.PI/2+a(-1.3,1.3),qt=a(90,220);bt(Ht,tt,{vx:Math.cos(F)*qt,vy:Math.sin(F)*qt,life:a(.7,1.2),size:a(.016,.026)})}for(let[Ht,tt]of Nt.twinkle||[]){let ae=bt(Ht,tt,{life:a(.8,1.2),size:.05,points:1,color:[1,.85,.75]});ae.born+=r()*.3}return Nt.flurry&&(Ot.flurry=1),Nt.leaf&&T&&(T.next=x),!0},greet(){A=x+.5},poke(Z){y[Z]&&de.push(Z)},get flare(){return y.reduce((Z,E)=>Math.max(Z,E.env),0)}}}function Kx(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Lc(i,t,e,n,s){i.beginPath();let r=s.length;for(let a=0;a<=r;a++){let o=a/r*Math.PI*2,l=n*(1+s[a%r]),c=t+Math.cos(o)*l,f=e+Math.sin(o)*l;if(a===0)i.moveTo(c,f);else{let d=(a-.5)/r*Math.PI*2,h=n*(1+.5*(s[a%r]+s[(a-1)%r]));i.quadraticCurveTo(t+Math.cos(d)*h*1.04,e+Math.sin(d)*h*1.04,c,f)}}i.closePath()}function Ku(){let i=()=>{let l=document.createElement("canvas");return l.width=240,l.height=40,l},t=i(),e=i(),n=i(),s=t.getContext("2d"),r=e.getContext("2d"),a=n.getContext("2d");for(let l of[r,a])l.fillStyle="#000",l.fillRect(0,0,240,40);s.fillStyle="#eef2f8",s.fillRect(0,0,240,40);let o=Kx(1225);for(let l=0;l<6;l++){let c=40*l+20,f=40/2,d=40*(.25+.05*o()),h=Array.from({length:7},()=>(o()-.5)*.16);s.save(),Lc(s,c,f,d,h),s.clip();let p=s.createRadialGradient(c-d*.45,f-d*.5,1,c-d*.2,f-d*.15,d*1.5);p.addColorStop(0,"#ffffff"),p.addColorStop(.55,"#f1f4f9"),p.addColorStop(1,"#c5d0e2"),s.fillStyle=p,s.fillRect(40*l,0,40,40),s.lineCap="round";for(let x=0;x<3;x++){let y=o()*Math.PI,m=(o()-.5)*d;s.strokeStyle=o()<.5?"rgba(255,255,255,0.9)":"rgba(196,208,228,0.7)",s.lineWidth=1.2+o()*1.6,s.beginPath(),s.moveTo(c+Math.cos(y)*d*.7-Math.sin(y)*m,f+Math.sin(y)*d*.7+Math.cos(y)*m),s.lineTo(c-Math.cos(y)*d*.7-Math.sin(y)*m,f-Math.sin(y)*d*.7+Math.cos(y)*m),s.stroke()}s.restore(),r.fillStyle="rgb(0, 190, 255)",Lc(r,c,f,d,h),r.fill(),a.fillStyle="#ff0000",a.strokeStyle="#ff0000",a.lineWidth=1.2,Lc(a,c,f,d,h),a.fill(),a.stroke()}return{print:t,fx:e,lift:n}}var Go=`
  uniform vec2 uSize;  // the panel's width and height, world units
  uniform float uThick;
  uniform float uZ0;   // where the stock starts through its thickness
  uniform float uBend;

  vec3 bow(vec3 p, out float th) {
    th = uBend * p.x / uSize.x;
    if (abs(uBend) < 1e-4) return p;
    float k = uBend / uSize.x;
    float s = sin(th);
    float c = cos(th);
    return vec3(s / k - s * p.z, p.y, (1.0 - c) / k + c * p.z);
  }
`,Qu=`
  uniform vec4 uMapBox;
  uniform vec2 uCardPx; // the card's print, in its pixels
  uniform vec2 uHomePx; // the print the pieces are cut from, in its pixels
  attribute vec4 aHome;
  attribute vec4 aAt;
  attribute vec4 aLook;

  // where on the panel a corner of the piece lands (before the bow), and its print's u there
  vec2 piece(vec2 corner, out vec2 along) {
    vec2 px = uSize / (uMapBox.zw * uCardPx);
    vec2 size = aHome.zw * uHomePx * px * aAt.z;
    float cs = cos(aAt.w);
    float sn = sin(aAt.w);
    vec2 o = corner * size * vec2(abs(aLook.w), 1.0);
    o.x *= sign(aLook.w);
    along = vec2(cs, sn) * sign(aLook.w);
    return (aAt.xy - uMapBox.xy) * uCardPx * px - vec2(0.0, uSize.y * 0.5) + vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs);
  }
  // and back from the panel to the card's print
  vec2 onPrint(vec2 p) {
    vec2 px = uSize / (uMapBox.zw * uCardPx);
    return uMapBox.xy + (p + vec2(0.0, uSize.y * 0.5)) / (uCardPx * px);
  }
`,Dc=`
  ${Go}
  uniform vec4 uTopBox;
#ifdef PIECE
  ${Qu}
  varying vec2 vAt;      // where on the card's print it is
  varying vec3 vLook;    // its opacity, its shine, its width's sign
  varying vec3 vCardTangent;
#endif
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    float th;
    vec2 along = vec2(1.0, 0.0); // the print's u, on the face
  #ifdef PIECE
    vec2 q = piece(position.xy, along);
    vec3 P = bow(vec3(q, uZ0 + uThick + ${6e-4} + aLook.x * uSize.y), th);
    vUv = aHome.xy + (position.xy + 0.5) * aHome.zw;
    vAt = onPrint(q);
    vLook = vec3(aLook.yz, sign(aLook.w));
  #elif defined(TOPPER)
    vec3 P = bow(vec3(uTopBox.xy + (position.xy + 0.5) * uTopBox.zw, uZ0 + uThick + ${6e-4}), th);
  #else
    vec3 P = bow(vec3((position.x + 0.5) * uSize.x, position.y * uSize.y, (position.z + 0.5) * uThick + uZ0), th);
  #endif
    float c = cos(th);
    float s = sin(th);
    vec3 n = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
    // the print's u runs along +x on the face toward +z, and along -x on the one toward -z
    vec3 t = vec3(along.x * c, along.y, along.x * s) * (normal.z < 0.0 ? -1.0 : 1.0);
    vec4 mv = modelViewMatrix * vec4(P, 1.0);
    vViewPos = mv.xyz;
    vNormal = normalMatrix * n;
    vTangent = normalMatrix * t;
  #ifdef PIECE
    vCardTangent = normalMatrix * vec3(c, 0.0, s);
  #endif
    gl_Position = projectionMatrix * mv;
  }
`,Qx=`
  uniform vec2 uLight; // the pointer nudges the lights a little

  float box(vec2 a, vec2 c, vec2 hs, float soft) {
    vec2 d = abs(a - c) - hs;
    return 1.0 - smoothstep(-soft, soft, max(d.x, d.y));
  }
  // a softbox up and to the left, a strip light right, a bounce card low
  float studio(vec3 r) {
    vec2 a = vec2(atan(r.x, r.z), asin(clamp(r.y, -1.0, 1.0))) - uLight;
    float e = 0.25;
    vec2 k = (a - vec2(-0.34, 0.27)) / vec2(0.26, 0.15);
    e += 2.4 * box(a, vec2(-0.34, 0.27), vec2(0.26, 0.15), 0.12) * (1.0 - 0.45 * dot(k, k));
    e += 1.9 * box(a, vec2(0.4, -0.02), vec2(0.045, 0.55), 0.06);
    e += 0.7 * box(a, vec2(0.0, -0.5), vec2(0.9, 0.06), 0.18);
    return e;
  }
`,jx=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  vec3 spectrum(float x) {
    return 0.5 + 0.5 * cos(6.2831853 * (x + vec3(0.0, 0.33, 0.67)));
  }
`,t_=`
  float snowfall(vec2 p, vec4 s, float t) {
    float snow = 0.0;
    for (int k = 0; k < 3; k++) {
      float fk = float(k);
      float cells = 70.0 - fk * 18.0;
      vec2 q = p * cells;
      q.y += s.z * (1.4 + fk * 0.4);
      q.x += sin(q.y * 0.21 + fk * 2.0 + t * 0.6) * 0.45 - s.y * (1.0 + fk * 0.5);
      vec2 cell = floor(q);
      vec2 f = fract(q) - 0.5;
      vec2 o = (vec2(hash12(cell + 5.3 + fk), hash12(cell + 9.1 - fk)) - 0.5) * 0.55;
      float r = (0.07 + 0.07 * hash12(cell + 2.9)) * (1.0 + fk * 0.25);
      snow += step(hash12(cell + fk * 31.7), s.x) * smoothstep(r, r * 0.35, length(f - o));
    }
    return min(snow, 1.0);
  }
`,e_=`
  uniform vec4 uMoveA[MOVERS]; // its pivot; how far it's turned; 1 if it's a cut-out
  uniform vec4 uMoveB[MOVERS]; // its patch: an oval's middle and radii, or a capsule's tip and radius, and -1
  uniform vec4 uMoveC[MOVERS]; // how far it's stretched, either way, and shifted
  uniform vec4 uMoveD[MOVERS]; // how soft its patch's edge is; its ripple, how far that's run, and which way it runs

  // how far into a mover's patch a place is: 0 in its middle, or on its spine, and 1 at its edge
  float patchAt(vec2 p, vec4 a, vec4 b) {
    if (b.w < 0.0) {
      vec2 ab = b.xy - a.xy;
      float h = clamp(dot(p - a.xy, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      return length(p - a.xy - ab * h) / b.z;
    }
    return length((p - b.xy) / b.zw);
  }

  // where in the painting a place on a mover comes from, as far as w moves it
  vec2 unmove(vec2 p, vec4 a, vec4 b, vec4 c, vec4 d, float w) {
    vec2 r = p - a.xy - c.zw * w;
    float th = -a.z * w;
    float cs = cos(th);
    float sn = sin(th);
    r = vec2(r.x * cs - r.y * sn, r.x * sn + r.y * cs) / mix(vec2(1.0), c.xy, w);
    if (d.y != 0.0) {
      // a ripple out along it from the pivot, swelling toward its free end, a wave its length long
      vec2 dir = vec2(cos(d.w), sin(d.w));
      float span = b.w < 0.0 ? length(b.xy - a.xy) : max(b.z, b.w) * 1.2;
      float along = dot(r, dir) / span;
      r -= vec2(-dir.y, dir.x) * d.y * w * sin(along * 6.2831853 - d.z) * clamp(along, 0.0, 1.0);
    }
    return a.xy + r;
  }

  // how much of a cut-out's outline is at a place
  float cutAt(vec2 p, vec4 a, vec4 b, float aspect) {
    float inside = 1.0 - step(1.0, patchAt(p, a, b));
    return inside * smoothstep(0.2, 0.7, textureLod(uLift, vec2(p.x / aspect, p.y), 0.0).r);
  }

  vec2 moved(vec2 at) {
    float aspect = uCardPx.x / uCardPx.y;
    vec2 p = vec2(at.x * aspect, at.y);
    vec2 q = p;
    for (int i = 0; i < MOVERS; i++) {
      vec4 a = uMoveA[i];
      vec4 b = uMoveB[i];
      float e = patchAt(p, a, b);
      if (e >= 1.4) continue;
      vec4 c = uMoveC[i];
      vec4 d = uMoveD[i];
      if (a.w > 0.5) {
        // where it is now, and where it was: the gap it's left shows what was behind it, shifted
        vec2 from = unmove(p, a, b, c, d, 1.0);
        q += (from - p) * max(cutAt(p, a, b, aspect), cutAt(from, a, b, aspect));
      } else if (e < 1.0) {
        q += unmove(p, a, b, c, d, smoothstep(1.0, 1.0 - d.x, e)) - p;
      }
    }
    return vec2(q.x / aspect, q.y);
  }
`,Nc=`
  uniform vec4 uMapBox;  // where the card lies on its print: its corner and size, v up
  uniform sampler2D uMap;
  uniform sampler2D uFx;
  uniform vec2 uFxTexel;
  uniform vec2 uSize;
  uniform vec3 uTint;    // what the foil throws back
  uniform vec3 uPaper;   // the stock, for its cut edge
  uniform float uRelief;
  uniform float uTooth;  // paper fibre, for the faces drawn here; the renders have their own
  uniform float uShade;  // how much light gets in: the cover shades the inside as it shuts
  uniform vec3 uLamp;    // the lamp that follows the pointer, view space
  uniform float uLampOn;
  uniform float uDim;
#ifdef LIVE
  uniform sampler2D uLift;
  uniform float uTime;
  uniform float uLive;   // how much of its life shows: none once the cover's turned away
  uniform vec2 uCardPx;
#endif
#ifdef SNOWFALL
  uniform vec4 uSnow;    // how thick the snow falls behind the glass, how far it's drifted and fallen
#endif
#ifdef GLOWS
  // each light, as it is this moment: where it is on the card's print (v up), and its core's
  // radius and its light's reach, as shares of the print's height; its colour, and how many rays
  // it throws; how hard it rakes the paint round it, its halo, how bright what's painted as giving
  // its light comes up, and how much that twinkles; how much it warms the picture, its rays, and
  // how far they've turned
  uniform vec4 uGlowAt[GLOWS];
  uniform vec4 uGlowCol[GLOWS];
  uniform vec4 uGlowLight[GLOWS];
  uniform vec4 uGlowWarm[GLOWS];
#endif
#ifdef PIECE
  varying vec2 vAt;
  varying vec3 vLook;
  varying vec3 vCardTangent;
#endif
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec3 vViewPos;
  ${Qx}
  ${jx}
#ifdef SNOWFALL
  ${t_}
#endif
#ifdef MOVERS
  ${e_}
#endif

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(-vViewPos);
    vec3 L = normalize(vec3(-0.45 + uLight.x, 0.55 + uLight.y, 0.7));
  #if FACE == 1
    vec3 edge = uPaper * (0.5 + 0.42 * max(dot(N, L), 0.0) + 0.1 * max(dot(N, V), 0.0));
    gl_FragColor = vec4(mix(vec3(1.0), edge * uShade, uDim), 1.0);
  #else
  #ifdef PIECE
    // a piece of a print, cut to its outline in the lift mask's red, and only where it's over the card
    vec2 uv = vUv;
    vec2 at = vAt;
    vec4 lift = texture2D(uLift, uv);
    vec2 over = step(uMapBox.xy, at) * step(at, uMapBox.xy + uMapBox.zw);
    float cover = lift.r * vLook.x * uLive * over.x * over.y;
    if (cover < 0.004) discard;
  #elif defined(TOPPER)
    vec2 uv = vUv;
    vec2 on = step(uMapBox.xy + uFxTexel, uv) * step(uv, uMapBox.xy + uMapBox.zw - uFxTexel);
    float a = texture2D(uMap, uv).a;
    // kept to about a pixel at the outline, for the multisampling to smooth (alpha to coverage)
    float cover = clamp((a - 0.5) / max(fwidth(a), 1e-3) + 0.5, 0.0, 1.0) * (1.0 - on.x * on.y);
    if (cover < 0.01) discard;
    if (!gl_FrontFacing) {
      // once the card's open, the pieces' backs stand out past the cover's edges: bare stock, and
      // in the cover's shade
      vec3 Nk = -N;
      float lit = 0.6 + 0.25 * max(dot(Nk, L), 0.0) + 0.08 * max(dot(Nk, V), 0.0);
      gl_FragColor = vec4(mix(vec3(1.0), uPaper * lit, uDim), cover);
      return;
    }
  #else
    vec2 uv = uMapBox.xy + vUv * uMapBox.zw;
    float cover = 1.0;
  #endif
  #if defined(LIVE) && !defined(PIECE)
    // where this is on the card (the lights and the snow behind glass stay put), and where in the
    // painting to look for it, its moving parts moved
    vec2 at = uv;
  #ifdef MOVERS
    uv = moved(at);
  #endif
    vec4 lift = texture2D(uLift, uv);
  #endif
    vec3 base = texture2D(uMap, uv).rgb;
    vec3 fx = texture2D(uFx, uv).rgb;
    float foil = fx.r;

    // the stamp's relief, the paper's tooth, and the foil's own fine crinkle
    vec3 T = normalize(vTangent);
    vec3 B = normalize(cross(N, T));
  #ifdef PIECE
    B *= vLook.z; // a piece turned over runs its print the other way
    vec3 Tc = normalize(vCardTangent);
    vec3 Bc = normalize(cross(N, Tc));
  #else
    vec3 Tc = T;
    vec3 Bc = B;
  #endif
    // the paper's grain is the card's, so it runs on unbroken into the pieces past its edges
    vec2 q = (uv - uMapBox.xy) / uMapBox.zw * uSize / max(uSize.x, uSize.y);
    vec2 tooth = vec2(noise(q * vec2(420.0, 160.0)), noise(q * vec2(160.0, 420.0) + 7.3)) - 0.5;
    vec2 crinkle = vec2(noise(q * 180.0), noise(q * 180.0 + 11.1)) - 0.5;
  #ifdef PAINT
    // Impasto: a ridge of paint is lit on one side and shaded on the other, so the way the print's
    // light and dark run across a stroke stands in for its slope. fx.b says how much relief there is.
    float pearl = 0.0;
    float gloss = fx.g;
    vec3 Y = vec3(0.299, 0.587, 0.114);
    float hx = dot(texture2D(uMap, uv + vec2(uFxTexel.x, 0.0)).rgb - texture2D(uMap, uv - vec2(uFxTexel.x, 0.0)).rgb, Y);
    float hy = dot(texture2D(uMap, uv + vec2(0.0, uFxTexel.y)).rgb - texture2D(uMap, uv - vec2(0.0, uFxTexel.y)).rgb, Y);
    vec2 bump = vec2(hx, hy) * uRelief * fx.b + tooth * 0.08 * uTooth + crinkle * 0.3 * foil;
  #else
    float pearl = fx.g;
    float gloss = 0.0;
    float hx = texture2D(uFx, uv + vec2(uFxTexel.x, 0.0)).b - texture2D(uFx, uv - vec2(uFxTexel.x, 0.0)).b;
    float hy = texture2D(uFx, uv + vec2(0.0, uFxTexel.y)).b - texture2D(uFx, uv - vec2(0.0, uFxTexel.y)).b;
    vec2 bump = vec2(hx, hy) * uRelief + tooth * 0.08 * (1.0 - foil) + crinkle * 0.3 * foil;
  #endif
    vec3 Nb = normalize(N - T * bump.x - B * bump.y);
    base *= 1.0 + uTooth * 0.06 * (noise(q * vec2(700.0, 260.0)) - 0.5);

    float ndl = max(dot(Nb, L), 0.0);
    float caught = smoothstep(0.35, 2.4, studio(reflect(-V, Nb)));
    vec3 Lp = normalize(uLamp - vViewPos);
    float nh = max(dot(Nb, normalize(Lp + V)), 0.0);
    float hot = pow(nh, 220.0) * uLampOn;
    float glow = pow(nh, 28.0) * uLampOn;

    // the paper: matte stock under a soft key, with a breath of sheen where the lamp is
    vec3 paper = base * (0.8 + 0.26 * ndl) + glow * 0.03;
  #ifdef PAINT
    // wet paint: a tight white glint off each ridge that faces the lamp, and the studio faint in it
    paper += gloss * (vec3(1.0, 0.98, 0.94) * (hot * 0.8 + pow(nh, 90.0) * uLampOn * 0.12 + glow * 0.025) + 0.03 * caught * caught);
  #endif

    // The foil is a mirror: what it shows is the studio and the lamp. The print already has the
    // foil's colour and the shading of its emboss in it, so that sits low where the foil reflects
    // nothing bright and comes up, shading and all, where it catches a light; where it looks
    // straight back at one it flashes white-hot in the foil's own colour.
  #ifdef TINT_PRINT
    vec3 near = texture2D(uMap, uv, 3.0).rgb;
    vec3 tint = mix(near / max(max(near.r, near.g), max(near.b, 0.05)), vec3(1.0), 0.2);
  #else
    vec3 tint = uTint;
  #endif
    vec3 metal = base * (mix(0.42, 1.0, caught) + glow * 0.95) + tint * (0.6 * pow(caught, 3.0) + hot * 2.4);

    // the pearl ink: a satin sheen, with a faint shift of colour as it turns
    float phase = dot(Nb.xy, vec2(1.7, 1.1)) * 1.4 + dot(V.xy, vec2(0.9, -0.6)) + uv.y * 0.8;
    vec3 satin = mix(vec3(1.0), spectrum(phase), 0.35) * (hot * 0.7 + glow * 0.22 + 0.12 * caught);

    vec3 col = (mix(paper, metal, foil) + satin * pearl) * uShade;
  #ifdef PIECE
    // a piece that twinkles (a star) comes up bright enough to bloom
    col += base * vLook.y * 1.6;
  #endif
  #ifdef SNOWFALL
    float snow = snowfall(at * vec2(uCardPx.x / uCardPx.y, 1.0), uSnow, uTime) * lift.b * uLive;
    col = mix(col, vec3(0.93, 0.95, 1.0) * (0.86 + 0.2 * ndl), snow * 0.85);
  #endif
  #ifdef GLOWS
    vec3 lit = vec3(0.0);
    vec3 warm = vec3(0.0);
    vec2 aspect = vec2(uCardPx.x / uCardPx.y * uMapBox.z / uMapBox.w, 1.0);
    for (int i = 0; i < GLOWS; i++) {
      vec4 g = uGlowAt[i];
      vec4 c = uGlowCol[i];
      vec4 on = uGlowLight[i];
      vec4 sky = uGlowWarm[i];
      vec2 d = (at - g.xy) * aspect;
      float r = length(d);
      float fall = 1.0 / (1.0 + r * r / (g.w * g.w));
      // its light, from just above the paint, rakes across the strokes round it and glints in
      // what's wet or gilt
      vec3 Lg = normalize(-Tc * d.x - Bc * d.y + N * g.z * 1.5);
      float rake = max(dot(Nb, Lg), 0.0);
      float sheen = pow(max(dot(Nb, normalize(Lg + V)), 0.0), 36.0);
      lit += c.rgb * on.x * fall * (base * rake * 0.45 + (gloss + foil) * sheen * 0.4);
      // what's painted as giving its light (the flame, the lit glass) comes up bright enough to
      // bloom; a twinkle sets each lit window going on its own
      float flick = mix(1.0, 0.35 + 1.3 * noise(at * 46.0 + vec2(uTime * 0.35, -uTime * 0.2)), on.w);
      lit += c.rgb * on.z * lift.g * flick * smoothstep(g.w, g.w * 0.25, r) * (0.5 + 1.2 * base);
      // a soft halo round it, laid on with the warmth so it goes gold, not blank white
      warm += c.rgb * on.y * exp(-r * r / (g.z * g.z * 5.0));
      // its rays: shafts of light out across the picture, with gaps between, turning slowly
      if (c.a > 0.5) {
        float a = atan(d.y, d.x);
        float beams = pow(0.5 + 0.5 * cos(a * c.a + sky.z), 24.0)
          + 0.5 * pow(0.5 + 0.5 * cos(a * (c.a + 3.0) - sky.z * 1.7 + 1.3), 40.0);
        warm += c.rgb * sky.y * beams * smoothstep(g.z * 0.6, g.z * 2.2, r) * exp(-1.3 * r / g.w);
      }
      // and it warms the whole picture, a little rosier than the light itself, the way a low sun
      // turns a blue sky pink
      warm += mix(c.rgb, vec3(1.0, 0.66, 0.6), 0.45) * sky.x * fall;
    }
    col += lit * uLive;
    // the warmth goes on as a screen: it lifts the darks and leaves the lights
    col += clamp(warm * uLive, 0.0, 1.0) * (1.0 - min(col, vec3(1.0)));
  #endif
    gl_FragColor = vec4(mix(vec3(1.0), col, uDim), cover);
  #endif
  }
`,ju=`
  ${Go}
  uniform vec4 uRect;     // what's casting it, on the panel: its corner and size
  uniform float uPad;     // room round the panel for the shadow to soften into
  uniform float uFromEye; // 0: cast along the key light, 1: along the view ray
  varying vec2 vLocal;
  varying float vLift;
  const vec3 LIGHT = vec3(0.05, -0.16, -1.0); // the way the key light travels
  const float BACKDROP = -1.2;
  void main() {
    vec3 p = vec3(uRect.xy - uPad + (position.xy + 0.5) * (uRect.zw + 2.0 * uPad), uZ0);
    vLocal = p.xy;
    float th;
    vec4 world = modelMatrix * vec4(bow(p, th), 1.0);
    vLift = world.z - BACKDROP;
    vec3 dir = mix(LIGHT, world.xyz - cameraPosition, uFromEye);
    vec3 hit = world.xyz + dir * (vLift / -dir.z);
    gl_Position = projectionMatrix * viewMatrix * vec4(hit, 1.0);
  }
`,tf=`
  uniform vec2 uSize;
  uniform float uStrength;
  uniform float uDim;
  uniform vec4 uRect;
  uniform sampler2D uPieces;
  uniform vec4 uPiecesBox; // where the print lies in that copy, as shares of it
  varying vec2 vLocal;
  varying float vLift;
  float soft(vec2 d, float r) {
    vec2 s = 1.0 - smoothstep(-r, r, d);
    return s.x * s.y;
  }
  float pieces(vec2 at, float r) {
    float texel = uRect.w / (uPiecesBox.w * float(textureSize(uPieces, 0).y));
    vec2 q = at * 2.0 - 1.0;
    return textureLod(uPieces, at, log2(max(1.0, 2.0 * r / texel))).a * step(max(abs(q.x), abs(q.y)), 1.0);
  }
  void main() {
    vec2 d = abs(vLocal - vec2(uSize.x * 0.5, 0.0)) - uSize * 0.5;
    float blur = 0.025 + 0.07 * max(vLift - 1.1, 0.0);
    float a = min(1.0, soft(d, blur) * 0.55 + soft(d, blur * 4.0 + 0.04) * 0.6);
  #ifdef TOPPER
    vec2 at = uPiecesBox.xy + (vLocal - uRect.xy) / uRect.zw * uPiecesBox.zw;
    a = max(a, min(1.0, pieces(at, blur) * 0.55 + pieces(at, blur * 4.0 + 0.04) * 0.6));
  #endif
    float strength = uStrength * min(1.8, pow(1.2 / max(vLift, 0.2), 1.5));
    gl_FragColor = vec4(0.05, 0.05, 0.08, a * strength * uDim);
  }
`,ef=`
  ${Go}
  ${Qu}
  uniform vec2 uLight;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec2 vAt;
  varying float vLod;
  varying float vOpacity;
  void main() {
    vec2 along;
    vec2 q = piece(position.xy, along);
    float lift = aLook.x * uSize.y;
    // cast away from the key light (up and to the left), and further for a higher piece
    vec2 away = vec2(0.64 - uLight.x * 1.6, -0.79 - uLight.y * 1.6) * lift;
    float th;
    vec3 P = bow(vec3(q + away, uZ0 + uThick + ${6e-4*.5}), th);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.0);
    vUv = aHome.xy + (position.xy + 0.5) * aHome.zw;
    vBox = vec4(aHome.xy, aHome.xy + aHome.zw);
    vAt = onPrint(q + away);
    // blurred by about a third of its height off the face, in texels of the print it's cut from
    // (one of which covers aAt.z of the card's pixels)
    vec2 px = uSize / (uMapBox.zw * uCardPx);
    float blur = (0.0015 * uSize.y + lift * 0.22) / (px.y * aAt.z);
    vLod = clamp(log2(max(blur * 0.7, 1.0)), 0.0, 3.0);
    vOpacity = aLook.y;
  }
`,nf=`
  uniform sampler2D uLift;
  uniform vec4 uMapBox;
  uniform float uStrength;
  uniform float uDim;
  uniform float uLive;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec2 vAt;
  varying float vLod;
  varying float vOpacity;
  void main() {
    // faded out toward the box's edge, so a wide blur never shows where it's cut off
    vec2 e = min(vUv - vBox.xy, vBox.zw - vUv) / (vBox.zw - vBox.xy);
    vec2 over = step(uMapBox.xy, vAt) * step(vAt, uMapBox.xy + uMapBox.zw);
    float a = textureLod(uLift, vUv, vLod).r * smoothstep(0.0, 0.12, min(e.x, e.y)) * over.x * over.y;
    a *= uStrength * vOpacity * uDim * uLive;
    if (a < 0.002) discard;
    gl_FragColor = vec4(0.06, 0.05, 0.07, a);
  }
`,sf=`
  ${Go}
  uniform vec4 uMapBox;
  uniform vec2 uCardPx;
  attribute vec4 aAt;    // where (u, v up, on the card's print); its size, as a share of the card's height; its turn
  attribute vec4 aGlint; // its colour, and how bright it is
  attribute vec4 aShape; // its points; how far it stands off the face, as a share of the card's height; how soft it is; 1 for a shooting star
  varying vec2 vC;
  varying vec4 vGlint;
  varying vec3 vShape;
  void main() {
    vec2 px = uSize / (uMapBox.zw * uCardPx);
    float cs = cos(aAt.w);
    float sn = sin(aAt.w);
    vec2 o = position.xy * aAt.z * uSize.y;
    o = vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs);
    vec2 mid = (aAt.xy - uMapBox.xy) * uCardPx * px - vec2(0.0, uSize.y * 0.5);
    float th;
    vec3 P = bow(vec3(mid + o, uZ0 + uThick + ${6e-4*2} + aShape.y * uSize.y), th);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.0);
    vC = position.xy * 2.0;
    vGlint = aGlint;
    vShape = aShape.xzw;
  }
`,rf=`
  uniform float uDim;
  uniform float uLive;
  varying vec2 vC;
  varying vec4 vGlint;
  varying vec3 vShape; // its points, how soft it is (a firefly's glow, not a star's spark), a shooting star
  void main() {
    float k = vGlint.a * uDim * uLive;
    if (k < 0.002) discard;
    float r2 = dot(vC, vC);
    vec2 a = abs(vC);
    float points = (exp(-a.y * 46.0) * (1.0 - a.x) + exp(-a.x * 46.0) * (1.0 - a.y)) * vShape.x;
    float light = exp(-r2 * mix(30.0, 7.0, vShape.y)) * 1.3 + exp(-r2 * 9.0) * 0.12 + points * 0.8;
    if (vShape.z > 0.5) {
      float x = vC.x - 0.8;
      float head = exp(-(x * x * 90.0 + vC.y * vC.y * 400.0)) * 2.2;
      float tail = smoothstep(-1.0, 0.8, vC.x) * step(vC.x, 0.8) * exp(-vC.y * vC.y * 900.0);
      light = head + tail * tail;
    }
    gl_FragColor = vec4(vGlint.rgb * light * k * (1.0 - smoothstep(0.85, 1.0, max(a.x, a.y))), 1.0);
  }
`,af={uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmount:{value:.03}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAmount;
    varying vec2 vUv;
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      float n = hash12(gl_FragCoord.xy + fract(uTime * 7.13) * 917.0) - 0.5;
      c.rgb += n * uAmount * smoothstep(0.02, 0.3, l) * (1.0 - smoothstep(0.85, 1.0, l));
      gl_FragColor = c;
    }
  `};var of=48,lf=30,Ps=6;var cf=.012,hf=.0035,uf=4e-4,ff=Math.PI*.94,n_=2.6,i_=2.8,s_=4.6,df=.6,pf=1.15,r_=.24,Ho=1.6,Uc=.011,mf=.2,gf=256,a_=.5,Is=(i,t,e)=>Math.min(e,Math.max(t,i)),qo=i=>Is(i,0,1),wi=(i,t,e)=>i+(t-i)*e,Wo=(i,t,e)=>{let n=qo((e-i)/(t-i));return n*n*(3-2*n)},Fc=i=>i*i*i,Xo=i=>1-Math.pow(1-i,3),xf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,o_=i=>1-Math.exp(-6*i)*Math.cos(3*Math.PI*i);function Rn(i,t){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++){let[n,s,r=xf]=t[e],[a,o]=t[e-1];if(i<=n)return wi(o,s,r((i-a)/(n-a)))}return t[t.length-1][1]}function l_(){return{x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,dim:1}}function Oc(i,t,e){let n=l_();return n.y=.025*Math.sin(i*1.1+t)*e,n.rx=.07*Math.sin(i*.73+t*1.7)*e,n.ry=(.14*Math.sin(i*.9+t)+.035*Math.sin(i*2.3+t*3.1))*e,n.rz=.02*Math.sin(i*.55+t*.7)*e,n}function c_(i,t,e,n,s){i.y+=Rn(t,[[0,e*.12*n],[.42,e*(.5*n+.4*s),Xo],[1,0,xf]]),i.z+=Rn(t,[[0,-.6],[.25,-.35,Xo],[.5,.3],[1,0]]),i.s*=Rn(t,[[0,.62],[.42,.9,Xo],[1,1,Xo]]),i.rz+=Rn(t,[[0,-.28*e],[.42,.1*e],[1,0,o_]]),i.rx+=Rn(t,[[0,.1*e],[.42,-.4*e],[.8,.14*e],[1,0]])}function h_(i,t,e,n,s){i.y+=Rn(t,[[0,0],[.48,-e*(.5*s+.3*n)],[1,-e*.12*n]]),i.z+=Rn(t,[[0,0],[.45,-.5],[1,-.9,Fc]]),i.s*=Rn(t,[[0,1],[1,.62,Fc]]),i.rz+=Rn(t,[[0,0],[.5,.2*e],[1,.08*e]]),i.rx+=Rn(t,[[0,0],[.45,.3*e],[1,0]]),i.dim=Rn(t,[[0,1],[.55,.8],[1,0,Fc]])}function _f(i,{cards:t,fonts:e,record:n,autoplay:s=!0,lift:r=.035,spin:a=!1,holdFront:o=i_,holdOpen:l=s_,getPaused:c,onIndex:f,onOpen:d,onSide:h=()=>{},onReady:p,onProgress:x,onFail:y}){let m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,g=window.__GC_PERF||{},w=m?.35:1,P=!1,M={front:o*(m?1.6:1),open:l*(m?1.6:1)},A;try{A=new Lo({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n})}catch{return y(),{go(){},goTo(){},setOpen(){},toggleOpen(){},turnTo(){},replace(){},dispose(){}}}A.setPixelRatio(n?1:Math.min(window.devicePixelRatio||1,g.dprCap??2)),A.setClearColor(16447214,1),A.toneMapping=un;let S=new Qs,C=new We(lf,1,.1,50);C.position.set(0,0,Ps);let _=new Re(1,1,{type:Fe,samples:g.samples??4}),T=new Fo(A,_);T.addPass(new Bo(S,C));let k=new As(new Gt(1,1),mf,.3,1.3);T.addPass(k),T.addPass(new Oo);let L=new Es(af);T.addPass(L);let I={value:new Gt},z={value:new X(0,0,Ho-Ps)},Y={value:.7},V={value:0},K=new fi(1,1,1,of,1,1),$=new di(1,1,of,1),it=new ar,st=A.capabilities.getMaxAnisotropy(),ft=(U,j)=>(U.colorSpace=j?He:Cn,U.anisotropy=st,U),vt=(U,j)=>it.loadAsync(U).then(Lt=>ft(Lt,j)),bt=(U,j)=>typeof U=="string"?vt(U,j):Promise.resolve(ft(new Kn(U),j)),Qt=null,ie=()=>{if(!Qt){let{print:U,fx:j,lift:Lt}=Ku();Qt=[U,j,Lt].map((Mt,Ft)=>ft(new Kn(Mt),Ft===0)),Rt.push(...Qt)}return Qt},jt=null,et=()=>{if(!jt){let{print:U,fx:j,lift:Lt}=Xu();jt=[U,j,Lt].map((Mt,Ft)=>ft(new Kn(Mt),Ft===0)),Rt.push(...jt)}return jt},ut=U=>Promise.all([bt(U.src?.front??`/cards/${U.slug}.webp`,!0),bt(U.src?.fx??`/cards/${U.slug}-fx.webp`,!1),U.live?bt(U.src?.lift??`/cards/${U.slug}-lift.webp`,!1):null,U.live?.snow?ie():null]).then(([j,Lt,Mt,Ft])=>Wu(U,j.image,Lt.image,e,Mt?.image).then(Zt=>[j,Lt,Zt,{liftMask:Mt,strip:Ft}]));function ht(U,[j,Lt,Mt,Ft]){let Zt=gf/Math.max(U.width,U.height),Ce=Math.round(U.width*Zt),_e=Math.round(U.height*Zt),v=Math.round(a_*gf),D=document.createElement("canvas");D.width=Ce+2*v,D.height=_e+2*v;let q=D.getContext("2d");return q.drawImage(U,v,v,Ce,_e),q.clearRect(v+j*Zt,v+Lt*Zt,Mt*Zt,Ft*Zt),{tex:new Kn(D),box:new pe(v/D.width,v/D.height,Ce/D.width,_e/D.height)}}let Ot=new pe(0,0,1,1),xt=[],Rt=[K,$,_],de=1,$t=1,he=0;function le(U,j,Lt,Mt,Ft,{liftMask:Zt,strip:Ce}={}){let _e=(we,ze)=>ft(new Kn(we),ze),v={front:[Lt,Mt],left:[_e(Ft.left.print,!0),_e(Ft.left.masks,!1)],right:[_e(Ft.right.print,!0),_e(Ft.right.masks,!1)],back:[_e(Ft.back.print,!0),_e(Ft.back.masks,!1)],insert:[_e(Ft.insert.print,!0),_e(Ft.insert.masks,!1)]},D=[],q={value:new Gt(1,1)},H={value:cf},G={uSize:q,uThick:H,uZ0:{value:hf+2*uf},uBend:{value:0}},mt={uSize:q,uThick:H,uZ0:{value:-cf},uBend:{value:0}},Tt={uSize:{value:new Gt(1,1)},uThick:{value:hf},uZ0:{value:uf},uBend:{value:0}},dt={value:1},lt={value:1},Ct=we=>({value:new te().setRGB(...we.map(ze=>ze/255),He)}),zt=Ct(U.paper),Yt=U.tint==="print",Ut={value:new X(...Yt?[1,1,1]:U.tint)},re=U.body??[0,0,U.w,U.h],ve=new pe(re[0]/U.w,1-(re[1]+re[3])/U.h,re[2]/U.w,re[3]/U.h),Me={value:new pe},Vt=U.live&&Zt?Ju(U,{reduced:m}):null,Se=we=>({value:Array.from({length:we},()=>new pe)}),gt=Vt&&{uLift:{value:Zt},uTime:V,uLive:{value:1},uCardPx:{value:new Gt(U.w,U.h)},...Vt.glows&&{uGlowAt:Se(Vt.glows),uGlowCol:Se(Vt.glows),uGlowLight:Se(Vt.glows),uGlowWarm:Se(Vt.glows)},...Vt.movers&&{uMoveA:Se(Vt.movers),uMoveB:Se(Vt.movers),uMoveC:Se(Vt.movers),uMoveD:Se(Vt.movers)},...Vt.snowfall&&{uSnow:{value:new pe(.3,0,0,0)}}},Be=Vt&&{LIVE:1,...Vt.glows&&{GLOWS:Vt.glows},...Vt.movers&&{MOVERS:Vt.movers},...Vt.snowfall&&{SNOWFALL:1}},ne=(we,[ze,je],Vn,Gn,rn=Ot,Hn={})=>new ye({uniforms:{...we,uMapBox:{value:rn},uTopBox:Me,uMap:{value:ze},uFx:{value:je},uFxTexel:{value:new Gt(1/je.image.width,1/je.image.height)},uTint:Ut,uPaper:zt,uRelief:{value:U.relief??n_},uTooth:{value:Gn},uShade:Vn,uLamp:z,uLampOn:Y,uLight:I,uDim:dt,...Hn.uniforms},defines:{FACE:0,...Yt&&{TINT_PRINT:1},...U.paint&&{PAINT:1},...Hn.defines},vertexShader:Dc,fragmentShader:Nc,alphaToCoverage:!!Hn.defines?.TOPPER}),ke=(we,ze=zt)=>new ye({uniforms:{...we,uPaper:ze,uShade:{value:1},uLight:I,uDim:dt},defines:{FACE:1},vertexShader:Dc,fragmentShader:Nc}),Ye=ke(G),sn=ke(mt),Pn=[Ye,Ye,Ye,Ye],ge=Vt?{defines:Be,uniforms:gt}:{};Pn.push(ne(G,v.front,{value:1},U.tooth??0,ve,ge),ne(G,v.left,lt,1));let be=[sn,sn,sn,sn];be.push(ne(mt,v.right,lt,1),ne(mt,v.back,{value:1},1));let Qe=ke(Tt,Ct(Ec)),xe=[Qe,Qe,Qe,Qe,ne(Tt,v.insert,lt,1),Qe],In=new Ae(K,Pn),ei=new Ae(K,be),Fs=new Ae(K,xe),Os=!!U.body,qi=Os?new Ae($,ne(G,v.front,{value:1},U.tooth??0,ve,{defines:{TOPPER:1}})):null;qi&&(qi.material.side=hn);let Yo=Os?ht(Lt.image,re):null,Zo={value:new pe},Ur=(we,ze,je,Vn=Zo,Gn=!1)=>{let rn=new ye({uniforms:{...we,uRect:Vn,uPad:{value:.3},uFromEye:{value:ze},uStrength:{value:je},uDim:dt,uPieces:{value:Yo?.tex??null},uPiecesBox:{value:Yo?.box??Ot}},defines:Gn?{TOPPER:1}:{},vertexShader:ju,fragmentShader:tf,side:hn,transparent:!0,depthWrite:!1}),Hn=new Ae($,rn);return Hn.renderOrder=-1,D.push(rn),Hn},kc=Os?Me:Zo,wf=[Ur(G,0,.3,kc,Os),Ur(G,1,.13,kc,Os)],zc=[Ur(mt,0,.3),Ur(mt,1,.13)],$o=[],Yi={layers:{}},Vc=[],Gc=(we,ze)=>{let je=new lr().copy(new di(1,1));je.instanceCount=we;let Vn={};for(let Gn of ze){let rn=new er(new Float32Array(we*4),4);rn.setUsage(Zl),je.setAttribute(Gn,rn),Vc.push(rn),Vn[Gn]=rn.array}return D.push(je),{geometry:je,arrays:Vn}};if(Vt){let we={print:[Lt,Mt,Zt],snow:Ce,hearts:Vt.layers.hearts?et():null};for(let[rn,Hn]of Object.entries(Vt.layers)){if(!Hn)continue;let[Qo,Tf,Ef]=we[rn],{geometry:Hc,arrays:jo}=Gc(Hn,["aHome","aAt","aLook"]),Wc={uMapBox:{value:ve},uCardPx:gt.uCardPx,uHomePx:{value:new Gt(Qo.image.width,Qo.image.height)},uLift:{value:Ef}},Fr=ne(G,[Qo,Tf],{value:1},0,ve,{defines:{...Be,PIECE:1},uniforms:{...gt,...Wc}});Fr.transparent=!0,Fr.depthWrite=!1;let Xc=new ye({uniforms:{...G,...Wc,uLight:I,uDim:dt,uLive:gt.uLive,uStrength:{value:.36}},vertexShader:ef,fragmentShader:nf,transparent:!0,depthWrite:!1}),qc=new Ae(Hc,Xc),Yc=new Ae(Hc,Fr);qc.renderOrder=1,Yc.renderOrder={print:2,snow:3,hearts:3.5}[rn],$o.push(qc,Yc),D.push(Fr,Xc),Yi.layers[rn]={home:jo.aHome,at:jo.aAt,look:jo.aLook}}let{geometry:ze,arrays:je}=Gc(Vt.glints,["aAt","aGlint","aShape"]),Vn=new ye({uniforms:{...G,uMapBox:{value:ve},uCardPx:gt.uCardPx,uDim:dt,uLive:gt.uLive},vertexShader:sf,fragmentShader:rf,transparent:!0,depthWrite:!1,blending:zi}),Gn=new Ae(ze,Vn);Gn.renderOrder=4,$o.push(Gn),D.push(Vn,Zt),Yi.glints={at:je.aAt,glint:je.aGlint,shape:je.aShape},Vt.movers&&(Yi.move={a:gt.uMoveA.value,b:gt.uMoveB.value,c:gt.uMoveC.value,d:gt.uMoveD.value}),Vt.snowfall&&(Yi.snowfall=gt.uSnow.value),Vt.glows&&(Yi.glow={at:gt.uGlowAt.value,col:gt.uGlowCol.value,light:gt.uGlowLight.value,warm:gt.uGlowWarm.value})}let Ai=new Tn;Ai.rotation.order="YXZ";let Jo=new Tn,Ko=new Tn;return Ko.add(In,...qi?[qi]:[],...wf,...$o),Jo.add(ei,Fs,Ko,...zc),Ai.add(Jo),Ai.traverse(we=>{we.frustumCulled=!1}),Ai.visible=!1,S.add(Ai),D.push(...Object.values(v).flat(),...new Set([...Pn,...be,...xe])),qi&&D.push(qi.material,Yo.tex),{dispose(we=!1){S.remove(Ai);for(let ze of D)we&&ze.isMaterial||ze.dispose()},materials:D.filter(we=>we.isMaterial),def:U,root:Ai,spine:Jo,hinge:Ko,size:q.value,body:re,topBox:Me.value,backRect:Zo.value,insert:Fs,insertSize:Tt.uSize.value,bend:G.uBend,dim:dt,inside:lt,backShadows:zc.map(we=>[we.material.uniforms.uStrength,we.material.uniforms.uStrength.value]),seed:j*1.618+.4,links:Ft.links||[],life:Vt,live:gt?.uLive,liveOut:Yi,liveAttrs:Vc,th:{x:0,v:0},lay:{x:0,v:0},spread:{s:1,x:0},w:1,h:1}}function Z(){let U=i.clientWidth||1,j=i.clientHeight||1;A.setSize(U,j,!1),T.setSize(U,j),C.aspect=U/j,C.updateProjectionMatrix(),$t=2*Ps*Math.tan(Ql.degToRad(lf/2)),de=$t*C.aspect;let Lt=C.aspect<.8;he=$t*(n?0:r);for(let Mt of xt){let{w:Ft,h:Zt}=Mt.def,[Ce,_e,v,D]=Mt.body,q=g.cardScale??1,H=Math.min($t*(Lt?.52:.62)*q,de*(Lt?.78:.5)*q/(Ft/Zt))/Zt;Mt.w=v*H,Mt.h=D*H,Mt.size.set(Mt.w,Mt.h),Mt.backRect.set(0,-Mt.h/2,Mt.w,Mt.h),Mt.topBox.set(-Ce*H,Mt.h/2+(_e-Zt)*H,Ft*H,Zt*H);let[G,mt]=Mt.def.insert.size;Mt.insertSize.set(G*Mt.w,mt*Mt.h),Mt.insert.position.set((1-G)/2*Mt.w,0,0);let Tt=Math.min(1,de*.9/(2*Mt.w),$t*.8/Mt.h);if(Tt>=.72)Mt.spread={s:Tt,x:0};else{let dt=Math.min(1,de*.9/Mt.w);Mt.spread={s:dt,x:-Mt.w*dt/2}}}}let E={t:0,cur:0,tr:null,holdStart:0,count:0,queue:null,open:!1,read:!1,beat:df,feel:{item:null}};function St(U,j=!1){U&&a&&u("front"),E.tr&&!s&&!E.queue&&(E.later=U),!(E.tr||E.queue||U===E.open)&&(E.open=U,E.holdStart=E.t,U||(E.read=!0,E.beat=j?M.front:df),d(U))}function Nt(U,j={}){if(E.tr){E.tr.to!==U&&(E.queue={to:U,opts:j});return}if(U===E.cur){E.queue=null;return}if(E.open||xt[E.cur].th.x>.06){E.open&&(E.open=!1,d(!1)),E.queue={to:U,opts:j};return}E.tr={from:E.cur,to:U,start:E.t,dur:pf,dir:Math.floor(E.count/2)%2?-1:1},E.count++,f(U)}let Ht=U=>Nt((E.cur+U+xt.length)%xt.length),tt={nx:0,ny:0,sx:0,sy:0,over:!1,mouse:!1,down:!1,mode:null,x0:0,y0:0,x:0,y:0,t0:0,vx:0,lastX:0,lastT:0},ae=()=>({x:0,v:0}),F={rx:ae(),ry:ae()},qt={x:0,v:0,target:0,from:0,side:"front"},kt=()=>Math.cos(qt.x)<0;function b(U){qt.target=U;let j=(Math.round(U/Math.PI)%2+2)%2?"back":"front";j!==qt.side&&(qt.side=j,h(j))}function u(U){let j=Math.round((qt.x-(U==="back"?Math.PI:0))/(2*Math.PI));b((2*j+(U==="back"?1:0))*Math.PI)}let R=new hr,N=new Gt,O=new Ee,Q=new Oi,rt=new mn(new X(0,0,1),0),W=new X,J=new X;function ct(U,j,Lt,Mt,Ft){U.v+=(Lt*(j-U.x)-Mt*U.v)*Ft,U.x+=U.v*Ft}function Dt(U){if(N.set(tt.nx,tt.ny),R.setFromCamera(N,C),U.spine.updateMatrixWorld(),O.copy(U.spine.matrixWorld).invert(),Q.copy(R.ray).applyMatrix4(O),Math.abs(Q.direction.z)<1e-5)return null;let j=-Q.origin.z/Q.direction.z;return j<0?null:{x:Q.origin.x+Q.direction.x*j,y:Q.origin.y+Q.direction.y*j}}function ot(U,j){if(!j)return!1;let Lt=.02*U.w,Mt=U.w*Math.cos(U.th.x);return j.x>Math.min(0,Mt)-Lt&&j.x<U.w+Lt&&Math.abs(j.y)<U.h/2+Lt}function pt(U,j){if(!j||kt())return!1;let Lt=(U.def.edge??r_)*U.w;return Math.abs(j.x-U.w*Math.cos(U.th.x))<Lt&&Math.abs(j.y)<U.h/2}function At(U,j){if(!j||!U.links.length||U.th.x>.3)return null;let Lt=1-j.x/U.w,Mt=.5-j.y/U.h;return U.links.find(({box:[Ft,Zt,Ce,_e]})=>Lt>Ft&&Lt<Ce&&Mt>Zt&&Mt<_e)||null}function Bt(U,j){if(!j||!U.life||U.th.x>.3||kt()||!ot(U,j))return null;let[Lt,Mt,Ft,Zt]=U.body;return[Lt+j.x/U.w*Ft,Mt+(.5-j.y/U.h)*Zt]}function Jt(U){let j=i.getBoundingClientRect();tt.nx=(U.clientX-j.left)/j.width*2-1,tt.ny=-((U.clientY-j.top)/j.height)*2+1}function B(U){if(xt.length){Jt(U);try{i.setPointerCapture(U.pointerId)}catch{}Object.assign(tt,{down:!0,over:!0,mouse:U.pointerType==="mouse",mode:!E.tr&&!E.queue&&pt(xt[E.cur],Dt(xt[E.cur]))?"open":a?"spin":"tilt",x0:U.clientX,y0:U.clientY,x:U.clientX,y:U.clientY,t0:performance.now(),vx:0,lastX:U.clientX,lastT:performance.now()}),qt.from=qt.x,i.dataset.grabbing=""}}function _t(U){if(Jt(U),tt.over=!0,tt.mouse=U.pointerType==="mouse",!tt.down)return;let j=performance.now(),Lt=Math.max(1,j-tt.lastT);tt.vx=wi(tt.vx,(U.clientX-tt.lastX)/Lt*1e3,.4),tt.lastX=U.clientX,tt.lastT=j,tt.x=U.clientX,tt.y=U.clientY}function nt(U){if(!tt.down)return;let j=Math.hypot(U.clientX-tt.x0,U.clientY-tt.y0),Lt=performance.now()-tt.t0<350,Mt=xt[E.cur];if(j<6&&Lt){let Ft=Dt(Mt),Zt=!E.tr&&!E.open?Bt(Mt,Ft):null;if(a&&kt()){let Ce=At(Mt,Ft);Ce?window.open(Ce.href,"_blank","noopener,noreferrer"):u("front")}else Zt&&Mt.life.tap(...Zt)?E.holdStart=E.t:ot(Mt,Ft)?St(!E.open,!0):St(!1,!0)}else if(tt.mode==="spin")b(Math.round((qt.x+tt.vx*Uc*.2)/Math.PI)*Math.PI);else if(tt.mode==="open"){let Ft=Math.abs(tt.vx)>600?tt.vx<0:Mt.th.x>Math.PI/2;Ft!==E.open&&St(Ft,!0)}else Math.abs(tt.vx)>800&&Math.abs(U.clientX-tt.x0)>50&&Ht(tt.vx<0?1:-1);tt.down=!1,tt.mode=null,U.pointerType!=="mouse"&&(tt.over=!1),E.holdStart=Math.max(E.holdStart,E.t-(E.open?M.open:M.front)*.3),delete i.dataset.grabbing}function yt(){tt.down||(tt.over=!1)}n||(i.addEventListener("pointerdown",B),i.addEventListener("pointermove",_t),i.addEventListener("pointerup",nt),i.addEventListener("pointercancel",nt),i.addEventListener("pointerleave",yt));function wt(U,j){let Lt=U.lay.x;U.root.visible=!0,U.root.position.set(j.x+U.spread.x*Lt,j.y+he,j.z),U.root.rotation.set(j.rx,j.ry,j.rz),U.root.scale.setScalar(j.s*wi(1,U.spread.s,Lt)),U.spine.position.x=-(U.w/2)*(1-Lt),U.hinge.rotation.y=-U.th.x,U.dim.value=j.dim,U.inside.value=wi(.35,1,Wo(0,1.1,U.th.x));let Mt=Wo(.15,1.4,U.th.x);for(let[Ft,Zt]of U.backShadows)Ft.value=Zt*Mt;if(U.life){U.live.value=Wo(.1,.55,Math.cos(U.th.x));let Ft=U===E.feel.item?E.feel:{};U.life.step(E.dt,E.t,U.liveOut,P?{...Ft,still:P}:Ft);for(let Zt of U.liveAttrs)Zt.needsUpdate=!0}}function at(U){E.t+=U,E.dt=U,L.uniforms.uTime.value=E.t,V.value=E.t,E.tr&&E.t-E.tr.start>=E.tr.dur&&(E.cur=E.tr.to,E.tr=null,xt[E.cur].life?.greet(),E.open=!1,E.read=!1,E.holdStart=E.t,E.later!=null&&(St(E.later,!0),E.later=null));let j=xt[E.cur];if(!E.tr&&E.queue&&!E.open&&j.th.x<.06){let{to:lt,opts:Ct}=E.queue;E.queue=null,Nt(lt,Ct)}let Lt=E.tr?null:Dt(j),Mt=!E.tr&&(tt.down||tt.over&&tt.mouse&&ot(j,Lt));Mt&&(E.holdStart+=U);let Ft=E.t-E.holdStart;s&&!E.tr&&!E.queue&&!Mt&&!c()&&(E.open?Ft>M.open&&St(!1):E.read?j.th.x<.06&&Ft>E.beat&&Ht(1):Ft>M.front&&St(!0));let Zt=E.open?ff:0,Ce=!1,_e=!E.tr&&tt.down&&tt.mode==="open";_e&&Lt?Zt=Is(Math.acos(Is(Lt.x/j.w,-1,1)),0,ff):!E.tr&&!tt.down&&tt.over&&tt.mouse&&pt(j,Lt)&&(Zt+=E.open?-.24:.24,Ce=!0);let v=a&&!tt.down&&tt.over&&tt.mouse&&kt()&&At(j,Lt),D=!E.tr&&tt.over&&!E.open?Bt(j,Lt):null,q=E.feel.item===j?E.feel.at:null;E.feel=D?{item:j,at:D,vel:q?[(D[0]-q[0])/U,(D[1]-q[1])/U]:[0,0]}:{item:null};let H=D&&!tt.down&&tt.mouse&&j.life.hit(...D);for(let lt of xt){let Ct=lt===j?Zt:0;ct(lt.th,Ct,_e&&lt===j?260:55,_e&&lt===j?30:10,U),lt.th.x<0?(lt.th.x=0,lt.th.v=Math.abs(lt.th.v)*.2):lt.th.x>Math.PI&&(lt.th.x=Math.PI,lt.th.v=-Math.abs(lt.th.v)*.2),ct(lt.lay,lt===j&&E.open?1:0,70,15,U);let zt=Wo(0,.16,lt.th.x);lt.bend.value=Is(lt.th.v*(_e&&lt===j?.035:-.05)*zt,-.32,.32)}i.style.cursor=tt.down?"":v||H?"pointer":Ce?"grab":"",k.strength=mf+.12*(j.life?.flare??0);let G=1-Math.exp(-U*4);if(tt.sx=wi(tt.sx,tt.over?tt.nx:0,G),tt.sy=wi(tt.sy,tt.over?tt.ny:0,G),I.value.set(tt.sx*.14,tt.sy*.09),tt.down||(tt.vx*=Math.exp(-U*6)),tt.over)N.set(tt.nx,tt.ny),R.setFromCamera(N,C),R.ray.intersectPlane(rt,W)&&J.set(W.x*1.2,W.y*1.2,Ho-Ps);else if(P)J.set(j.root.position.x-j.w*.15,he+j.h*.2,Ho-Ps);else{let lt=j.w*wi(1,2*j.spread.s,j.lay.x),Ct=j.root.position.x;J.set(Ct+lt*.5*Math.sin(E.t*.55),he+j.h*.36*Math.sin(E.t*.8+1.3),Ho-Ps)}z.value.lerp(J,1-Math.exp(-U*(tt.over?9:3))),Y.value=wi(Y.value,tt.over?1:.7,1-Math.exp(-U*4));let mt=!E.tr&&tt.down&&tt.mode==="tilt",Tt=!E.tr&&tt.down&&tt.mode==="spin";ct(F.ry,mt?Is((tt.x-tt.x0)*.005,-.9,.9):0,90,9,U),ct(F.rx,mt||Tt?Is((tt.y-tt.y0)*.004,-.6,.6):0,90,9,U),Tt?(qt.x=qt.from+(tt.x-tt.x0)*Uc,qt.v=tt.vx*Uc):ct(qt,qt.target,30,9,U);for(let lt of xt)lt.root.visible=!1;let dt=(lt,Ct)=>{let zt=1-.45*Ct.lay.x;return lt.ry+=tt.sx*.3*zt,lt.rx-=tt.sy*.22*zt,lt};if(E.tr){let lt=E.tr,Ct=qo((E.t-lt.start)/lt.dur),zt=lt.from>=0?xt[lt.from]:null,Yt=xt[lt.to];if(zt){let re=dt(Oc(E.t,zt.seed,w),zt);h_(re,Ct,lt.dir,zt.h,Yt.h),wt(zt,re)}let Ut=dt(Oc(E.t,Yt.seed,w),Yt);c_(Ut,Ct,lt.dir,zt?zt.h:Yt.h,Yt.h),wt(Yt,Ut),x(0)}else{let lt=dt(Oc(E.t,j.seed,P?0:w*(1-.4*j.lay.x)),j);lt.ry+=F.ry.x+qt.x,lt.rx+=F.rx.x,wt(j,lt),s&&!c()&&!tt.down&&x(E.open?.4+.6*qo(Ft/M.open):E.read?1:.4*qo(Ft/M.front))}T.render()}let Pt=0,It=0,me=!1,ue=!1,Ke=U=>{if(ue||me){Pt=0;return}Pt=requestAnimationFrame(Ke);let j=It?Math.min((U-It)/1e3,1/20):1/60;It=U,at(j)},nn=()=>{ue||(ue=!0,Pt&&cancelAnimationFrame(Pt),Pt=0,It=0)},Nr=()=>{!ue||me||(ue=!1,It=0,Pt||(Pt=requestAnimationFrame(Ke)))},Ls=!0,Ds=typeof IntersectionObserver=="function"?new IntersectionObserver(U=>{Ls=U[U.length-1].isIntersecting,Ls&&!document.hidden?Nr():nn()},{rootMargin:"200px"}):null;Ds?.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden?nn():Ls&&Nr()});let Wi=new ResizeObserver(()=>xt.length&&Z());Wi.observe(i);let Ns=new Map,Xi=new Map,Ti=[],zn=48;function Us(U){let j=U.materials||[];U.dispose(!0);for(let Lt of j)for(let Mt of Object.values(Lt.uniforms||{}))Mt&&Mt.value&&Mt.value.isTexture&&(Mt.value=null);for(Ti.push(...j);Ti.length>zn;)Ti.shift().dispose()}let yn={key:null,item:null},ti=null;function Ei(U,j,Lt){if(!xt[U]){Xi.set(U,{def:j,key:Lt});return}if(Lt&&yn.key===Lt){let Ft=xt[U],Zt=yn.item;yn.key=ti,yn.item=Ft,S.remove(Ft.root),S.add(Zt.root),Object.assign(Zt,{th:Ft.th,lay:Ft.lay,seed:Ft.seed}),xt[U]=Zt,ti=Lt,Z();return}let Mt=(Ns.get(U)||0)+1;Ns.set(U,Mt),ut(j).then(([Ft,Zt,Ce,_e])=>{if(me||Ns.get(U)!==Mt){Ft.dispose(),Zt.dispose(),_e.liftMask?.dispose();return}let v=xt[U],D=le(j,U,Ft,Zt,Ce,_e);Object.assign(D,{th:v.th,lay:v.lay,seed:v.seed}),xt[U]=D,Z();let q=yn.item;S.remove(v.root),yn.key=ti,yn.item=v,ti=Lt||null,q&&Us(q)}).catch(()=>{})}return Promise.all(t.map(ut)).then(U=>{me||(U.forEach(([j,Lt,Mt,Ft],Zt)=>xt.push(le(t[Zt],Zt,j,Lt,Mt,Ft))),Z(),Xi.forEach(({def:j,key:Lt},Mt)=>Ei(Mt,j,Lt)),Xi.clear(),E.tr={from:-1,to:0,start:0,dur:pf,dir:1},f(0),p(),n?window.__cards={frame:at,ready:!0,st:E,goTo:j=>Nt(j),setOpen:j=>St(j,!0),poke:j=>xt[E.cur].life?.poke(j),tap:(j,Lt)=>{xt[E.cur].life?.tap(j,Lt)&&(E.holdStart=E.t)},turnTo:u,hold:j=>{P=!!j},size:()=>({w:xt[E.cur].def.w,h:xt[E.cur].def.h}),toScreen:(j,Lt)=>{let Mt=xt[E.cur],[Ft,Zt,Ce,_e]=Mt.body;Mt.spine.updateMatrixWorld();let v=new X((j-Ft)/Ce*Mt.w,(.5-(Lt-Zt)/_e)*Mt.h,0).applyMatrix4(Mt.spine.matrixWorld).project(C);return[(v.x+1)/2*i.width,(1-v.y)/2*i.height]},setPointer:(j,Lt)=>{tt.over=j!=null,tt.mouse=!0,j!=null&&Object.assign(tt,{nx:j,ny:Lt})}}:ue||(Pt=requestAnimationFrame(Ke)))}).catch(()=>!me&&y()),{go:Ht,goTo:U=>Nt(U),setOpen:U=>St(U,!0),toggleOpen:()=>St(!E.open,!0),turnTo:u,replace:Ei,note:U=>{ti=U||null},dispose(){me=!0,cancelAnimationFrame(Pt),Wi.disconnect(),Ds?.disconnect(),i.removeEventListener("pointerdown",B),i.removeEventListener("pointermove",_t),i.removeEventListener("pointerup",nt),i.removeEventListener("pointercancel",nt),i.removeEventListener("pointerleave",yt);for(let U of xt)U.dispose();yn.item?.dispose();for(let U of Ti)U.dispose();for(let U of Rt)U.dispose();T.dispose(),k.dispose(),A.dispose(),n&&delete window.__cards}}}var Bc="'Caveat', 'GCHand', 'Kaiti SC', 'STKaiti', 'KaiTi', '\u6977\u4F53', 'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive";function vf(i){if(window.parent!==window)try{window.parent.postMessage({type:"zhijian:preview-status",status:i,previewId:window.__MAKER_PREVIEW_ID||""},"*")}catch{}}var u_={details:.12,darks:.15,colour:.3};function yf(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("The picture could not be read")),n.src=i})}function f_(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function d_(i,t){if(Array.isArray(i)&&i.length===3)return{name:"custom",rgb:i.map(Number)};if(typeof i=="string"&&/^#?[0-9a-f]{6}$/i.test(i)){let n=parseInt(i.replace("#",""),16);return{name:"custom",rgb:[n>>16,n>>8&255,n&255]}}let e=nl.find(n=>n.key===i);return e?{name:e.name,rgb:e.rgb}:t.ground.plain?{name:"its own",rgb:t.ground.rgb.map(Math.round)}:{name:"Cream",rgb:nl.find(n=>n.key==="cream").rgb}}function p_(i){return!Array.isArray(i)||!i.length?null:typeof i[0]=="number"?[i]:i.filter(t=>Array.isArray(t)&&t.length===4)}function m_(i){return i&&typeof i=="object"?{key:"custom",name:i.name??"Custom",ink:i.ink,tint:i.tint??i.ink.map(t=>t/255),holo:!!i.holo}:ks.find(t=>t.key===i)??ks[0]}function g_(i){let t=i.finish??"foil",e=i.foil,n=e===!1||e==="none"?{on:"none"}:typeof e=="string"?{colour:e}:{...e||{}},s=n.on==="color"?"colour":n.on??(t==="foil"?"details":"none");return{...n,on:s,colour:m_(n.colour??n.color),amount:n.amount??u_[s]??.12}}function x_(i,t,e=14){let{w:n,h:s,lum:r}=t,o=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,n,s).data,l=Math.max(6,Math.round(Math.min(n,s)/48)),c=[],f=[];for(let y=l;y<s-l;y+=l)for(let m=l;m<n-l;m+=l){let g=y*n+m;o[g*4]>150?c.push([m,y]):r[g]>.9&&f.push([m,y])}let d=c.length>=6?c:[...c,...f],h=f_(d.length+7);for(let y=d.length-1;y>0;y--){let m=Math.floor(h()*(y+1));[d[y],d[m]]=[d[m],d[y]]}let p=Math.min(n,s)*.1,x=[];for(let y of d)if(x.every(m=>Math.hypot(y[0]-m[0],y[1]-m[1])>p)&&x.push(y),x.length>=e)break;return x}function __(i,t,e){let n=i.live?JSON.parse(JSON.stringify(i.live)):{},s=i.effects||{},r=t.w,a=t.h,o=l=>l&&typeof l=="object"?l:{};return s.snow&&!n.snow&&(n.snow={area:[0,-.03*a,r,1.03*a],count:26,size:[.5,.95],fall:[22,46],lift:[.012,.04],...o(s.snow)}),s.hearts&&!n.floatingHearts&&(n.floatingHearts={area:[.15*r,.5*a,.7*r,.4*a],every:[1.3,2.8],...o(s.hearts)}),s.fireflies&&!n.fireflies&&(n.fireflies={area:[.06*r,.4*a,.88*r,.55*a],count:12,color:[1,.8,.38],size:.04,...o(s.fireflies)},n.fireflies.colour&&(n.fireflies.color=n.fireflies.colour)),s.shootingStars&&!n.shooting&&(n.shooting={area:[.1*r,.05*a,.8*r,.3*a],every:[6,12],...o(s.shootingStars)}),s.sparkle&&!n.twinkles&&(n.twinkles={at:x_(e,t,o(s.sparkle).count??14),every:[1.5,5],size:.045,...o(s.sparkle)}),Object.keys(n).length?n:null}function Mf(i,t,e){let n=Jc(e,i.shape??"portrait"),s=["foil","paint","print"].includes(i.finish)?i.finish:"foil",r=d_(i.paper,n),a=g_(i),o=a.pick??(a.pickAt?Kc(n,a.pickAt[0]/(n.w-1),a.pickAt[1]/(n.h-1)):null),l=a.on==="none"?"colour":a.on,c=a.on==="none"&&!a.border?null:Qc(n,{mode:l,amount:a.amount,pick:a.on==="none"?null:o,border:!!a.border,area:p_(a.area)}),f,d;if(s==="paint")f=c?.rim?v_(n,c.rim,a.colour.ink):n.canvas,d=eh(n,c?.foil??null);else{let x=jc(n,c??{foil:new Float32Array(n.w*n.h),rim:null,designed:null},a.colour,r.rgb);f=x.print,d=x.fx}let h=__(i,n,d),p=h?th(n,h):null;return{slug:`card-${t+1}`,name:i.name??`Card ${t+1}`,finish:s==="paint"?"Paint":s==="print"?`Printed on ${r.name.toLowerCase()} paper`:`${a.colour.name} foil`,w:n.w,h:n.h,tint:s==="paint"?"print":a.colour.tint,paper:r.rgb,letter:i.message??"",insert:{size:[.9,.93],messageAt:i.messageAt??.5},motifs:i.inside,motifTheme:i.motifTheme,insideArt:i.insideArt,paperTint:!!i.paperTint,recipient:i.recipient,sender:i.sender,back:i.back??(i.name?[i.name]:[]),signature:i.signature?{lines:i.signature.slice(0,2),ink:a.colour.ink,holo:!!a.colour.holo,href:i.link}:void 0,tooth:1,paint:s==="paint"||void 0,relief:s==="paint"?i.relief??3:void 0,edge:h?.1:void 0,live:h,src:{front:f,fx:d,lift:p},page:{alt:i.alt??"",message:i.message??""}}}function v_(i,t,e){let{w:n,h:s,px:r}=i,a=document.createElement("canvas");a.width=n,a.height=s;let o=a.getContext("2d"),l=o.createImageData(n,s);for(let c=0;c<t.length;c++){let f=c*4;for(let d=0;d<3;d++)l.data[f+d]=r[f+d]+(e[d]-r[f+d])*t[c];l.data[f+3]=255}return o.putImageData(l,0,0),a}function y_(i){let t=112/Math.max(i.width,i.height),e=document.createElement("canvas");e.width=Math.round(i.width*t),e.height=Math.round(i.height*t);let n=e.getContext("2d");return n.imageSmoothingQuality="high",n.drawImage(i,0,0,e.width,e.height),e.toDataURL("image/jpeg",.85)}async function Sf(i,t){let e=t.cards||[],n=t.page||{},s=new URLSearchParams(location.search).has("record"),r=window.__GC_PERF||{};$c(r.long??1280),s&&(i.dataset.record="");let a=I=>i.querySelector(I),o=a(".gc-canvas"),l=a(".gc-sr"),c=a(".gc-hint"),f=a('[data-act="open"]'),d=a('[data-act="turn"]'),h=a(".gc-rail"),p=a(".gc-head"),x=a(".gc-heading"),y=a(".gc-sub");(n.heading||n.subheading)&&(a(".gc-head").hidden=!1,a(".gc-heading").textContent=n.heading??"",a(".gc-sub").textContent=n.subheading??"");let m=!1,g=()=>{if(m)return;m=!0,vf("failed"),i.dataset.failed="";let I=e[0]||{},z=a(".gc-fallback");z.hidden=!1,z.querySelector("img").src=I.image||"",z.querySelector("img").alt=I.alt||"",z.querySelector(".gc-letter").textContent=I.message||""},w;try{let I=await Promise.all(e.map(z=>yf(z.image)));try{let z=e.map(Y=>Y.message||"").join("");await document.fonts.load(`500 48px ${Bc}`,z||"A\u4E2D")}catch{}w=e.map((z,Y)=>Mf(z,Y,I[Y]))}catch(I){return console.error(I),g(),null}let P={index:0,open:!1,side:"front",touched:!1},M=()=>{let I=w[P.index];I&&(l.textContent=P.open?`${I.name}, open. Inside: ${I.page.message}`:P.side==="back"?`${I.name}, turned over to its back.`:`${I.name}. ${I.page.alt}`)},A=()=>{P.touched||(P.touched=!0,c.dataset.gone="")};w.length>1&&(h.hidden=!1,a(".gc-divider").hidden=!1,w.forEach((I,z)=>{let Y=document.createElement("button");Y.type="button",Y.className="gc-thumb",Y.setAttribute("aria-label",I.name);let V=document.createElement("img");V.alt="",V.draggable=!1,V.src=y_(I.src.front),Y.append(V),Y.addEventListener("click",()=>S.goTo(z)),h.append(Y)}));let S=_f(o,{cards:w,fonts:{hand:Bc},record:s,autoplay:!!n.autoplay,lift:n.lift??.05,spin:n.turnOver!==!1,holdFront:n.holdFront??6.5,holdOpen:n.holdOpen??6,getPaused:()=>!1,onIndex:I=>{P.index=I,P.open=!1,h.querySelectorAll(".gc-thumb").forEach((z,Y)=>{z.toggleAttribute("data-active",Y===I),z.setAttribute("aria-current",Y===I?"true":"false")}),M()},onOpen:I=>{P.open=I,f.setAttribute("aria-pressed",String(I)),f.toggleAttribute("data-on",I),I&&A(),M()},onSide:I=>{P.side=I,d.toggleAttribute("data-on",I==="back"),A(),M()},onReady:()=>{i.dataset.ready="",n.hint===!1&&(c.dataset.gone=""),M(),vf("ready")},onProgress:()=>{},onFail:g});f.addEventListener("click",()=>S.toggleOpen()),n.turnOver===!1&&(d.hidden=!0),d.addEventListener("click",()=>{S.setOpen(!1),S.turnTo(P.side==="back"?"front":"back")}),o.addEventListener("pointerdown",A,{once:!0}),window.addEventListener("keydown",I=>{I.target.closest?.("button, a, input, textarea")&&(I.key===" "||I.key==="Enter")||I.metaKey||I.ctrlKey||I.altKey||(I.key==="ArrowRight"?S.go(1):I.key==="ArrowLeft"?S.go(-1):I.key==="o"||I.key==="O"||I.key==="Enter"||I.key===" "?(I.preventDefault(),S.toggleOpen()):(I.key==="t"||I.key==="T")&&n.turnOver!==!1&&S.turnTo(P.side==="back"?"front":"back"))});let C=e[0]||{},_=0,T=I=>JSON.stringify({image:I.image,shape:I.shape,finish:I.finish,foil:I.foil,paper:I.paper,tint:I.tint,paint:I.paint,relief:I.relief,motifTheme:I.motifTheme,insideArt:I.insideArt,paperTint:I.paperTint,tooth:I.tooth,effects:I.effects,live:I.live,inside:I.inside,motifs:I.motifs,link:I.link}),k=I=>JSON.stringify(I);S.note?.(k(C));function L(I,z){if(!I.signature)return;let Y=I.foil,V=typeof Y=="string"?Y:Y?.colour??Y?.color,K=ks.find($=>$.key===V)??ks[0];return{...z||{},lines:I.signature.slice(0,2),ink:z?.ink??K.ink,holo:z?.holo??!!K.holo,href:I.link}}return S.updateCard=async I=>{let z=I?.cards?.[0];if(!z)return;let Y=++_,V=T(C)!==T(z),K=C.message!==z.message||JSON.stringify(C.signature)!==JSON.stringify(z.signature)||JSON.stringify(C.back)!==JSON.stringify(z.back)||C.name!==z.name||C.alt!==z.alt||C.messageAt!==z.messageAt||C.recipient!==z.recipient||C.sender!==z.sender,$=I.page||{};if(p.hidden=!($.heading||$.subheading),x.textContent=$.heading??"",y.textContent=$.subheading??"",!V&&!K)return;let it;if(V){let st=await yf(z.image);try{let ft=z.message||"";await document.fonts.load(`500 48px ${Bc}`,ft||"A\u4E2D")}catch{}if(Y!==_)return;it=Mf(z,0,st)}else{let st=w[0];it={...st,name:z.name??st.name,letter:z.message??"",insert:{...st.insert,messageAt:z.messageAt??st.insert.messageAt},back:z.back??(z.name?[z.name]:[]),recipient:z.recipient??"",sender:z.sender??"",motifTheme:z.motifTheme??st.motifTheme,insideArt:z.insideArt??st.insideArt,page:{alt:z.alt??"",message:z.message??""}}}Y===_&&(C=z,w[0]=it,M(),S.replace(0,it,k(z)))},S}async function bf(){let i=JSON.parse(document.getElementById("card-data").textContent),t=await Sf(document.querySelector(".gc"),i);if(!t)return;window.__GC_STAGE=t;let e=window.__GC_PENDING_UPDATE;e&&(window.__GC_PENDING_UPDATE=null,t.updateCard?.(e))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bf):bf();})();
