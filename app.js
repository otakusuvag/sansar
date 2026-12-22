(() => {
"use strict";
const $=id=>document.getElementById(id);

const D2R=Math.PI/180,AU=149597870.7,TAU=Math.PI*2,C_KMS=299792.458;
// a, da, e, de, I, dI, L, dL, peri, dperi, node, dnode  (JPL approx. elements, J2000, per century)
const B=[
{id:'sun',n:'Нар',k:'Од (G2V)',R:696340,rot:609.12,tilt:7.25,c:'#ffb547',ic:'radial-gradient(circle at 40% 40%,#fff6d0,#ffc04d 40%,#e2581c)',per:'≈230 сая жил',day:'25.4 өдөр'},
{id:'mercury',n:'Буд',k:'Хуурай гариг',T:1,R:2439.7,rot:1407.6,tilt:.03,c:'#c2b6aa',ic:'radial-gradient(circle at 38% 35%,#d8cfc4,#8d8279 70%)',per:'88 өдөр',day:'58.6 өдөр',
 el:[0.38709927,0.00000037,0.20563593,0.00001906,7.00497902,-0.00594749,252.25032350,149472.67411175,77.45779628,0.16047689,48.33076593,-0.12534081]},
{id:'venus',n:'Сугар',k:'Хуурай гариг',T:2,R:6051.8,rot:5832.5,tilt:177.36,c:'#f0d394',ic:'radial-gradient(circle at 38% 35%,#fbeac4,#d9b46c 70%)',per:'224.7 өдөр',day:'243 өдөр (эсрэг)',
 el:[0.72333566,0.00000390,0.00677672,-0.00004107,3.39467605,-0.00078890,181.97909950,58517.81538729,131.60246718,0.00268329,76.67984255,-0.27769418]},
{id:'earth',n:'Дэлхий',k:'Хуурай гариг',T:3,R:6371,rot:23.9345,tilt:23.44,c:'#5fa8ff',ic:'radial-gradient(circle at 38% 35%,#bfe1ff,#2d6fc4 45%,#2e6b2a 75%)',per:'365.26 өдөр',day:'23 ц 56 мин',
 el:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0]},
{id:'moon',n:'Сар',k:'Дэлхийн дагуул',T:4,R:1737.4,rot:655.72,tilt:6.68,c:'#d6d6d6',ic:'radial-gradient(circle at 38% 35%,#eee,#8a8a8a 75%)',per:'27.3 өдөр (Дэлхийг)',day:'27.3 өдөр',parent:'earth'},
{id:'mars',n:'Ангараг',k:'Хуурай гариг',T:5,R:3389.5,rot:24.6229,tilt:25.19,c:'#ff7a4d',ic:'radial-gradient(circle at 38% 35%,#ffb08a,#b9472a 70%)',per:'687 өдөр',day:'24 ц 37 мин',
 el:[1.52371034,0.00001847,0.09339410,0.00007882,1.84969142,-0.00813131,-4.55343205,19140.30268499,-23.94362959,0.44441088,49.55953891,-0.29257343]},
{id:'jupiter',n:'Бархасбадь',k:'Хийн аварга',T:6,R:69911,fl:.06487,rot:9.925,tilt:3.13,c:'#e9b98a',ic:'repeating-linear-gradient(170deg,#f2dcc0 0 4px,#c08a5c 4px 7px,#e8cfae 7px 10px)',per:'11.86 жил',day:'9 ц 56 мин',
 el:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106]},
{id:'saturn',n:'Санчир',k:'Хийн аварга',T:7,R:58232,fl:.09796,rot:10.656,tilt:26.73,c:'#f2d79a',ic:'repeating-linear-gradient(175deg,#f5e3b8 0 5px,#d4b47a 5px 8px)',per:'29.46 жил',day:'10 ц 33 мин',
 el:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794]},
{id:'uranus',n:'Тэнгэрийн ван',k:'Мөсөн аварга',T:8,R:25362,fl:.0229,rot:17.24,tilt:97.77,c:'#9fe3ea',ic:'radial-gradient(circle at 38% 35%,#d9f6f8,#7cc5cf 70%)',per:'84 жил',day:'17 ц 14 мин (эсрэг)',
 el:[19.18916464,-0.00196176,0.04725744,-0.00004397,0.77263783,-0.00242939,313.23810451,428.48202785,170.95427630,0.40805281,74.01692503,0.04240589]},
{id:'neptune',n:'Далайн ван',k:'Мөсөн аварга',T:9,R:24622,fl:.0171,rot:16.11,tilt:28.32,c:'#6f94ff',ic:'radial-gradient(circle at 38% 35%,#a9c3ff,#2c4fc4 70%)',per:'164.8 жил',day:'16 ц 06 мин',
 el:[30.06992276,0.00026291,0.00859048,0.00005105,1.77004347,0.00035372,-55.12002969,218.45945325,44.96476227,-0.32241464,131.78422574,-0.00508664]},
{id:'pluto',n:'Плутон',k:'Одой гариг',T:10,R:1188.3,rot:153.29,tilt:122.53,c:'#e2c7a8',ic:'radial-gradient(circle at 38% 35%,#f1e2cf,#a07e62 70%)',per:'248 жил',day:'6.4 өдөр (эсрэг)',
 el:[39.48211675,-0.00031596,0.24882730,0.00005170,17.14001206,0.00004818,238.92903833,145.20780515,224.06891629,-0.04062942,110.30393684,-0.01183482]}
];
const byId={};B.forEach(b=>byId[b.id]=b);
const PRIO=['sun','jupiter','saturn','earth','neptune','uranus','venus','mars','mercury','pluto','moon'];

/* ---------- orbital mechanics ---------- */
function kepler(M,e){let E=M+e*Math.sin(M);for(let i=0;i<10;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
function rot(a,e,I,w,O,E){ // ecliptic xyz -> three (x, z, -y)
  const xp=a*(Math.cos(E)-e),yp=a*Math.sqrt(1-e*e)*Math.sin(E);
  const cw=Math.cos(w),sw=Math.sin(w),cO=Math.cos(O),sO=Math.sin(O),cI=Math.cos(I),sI=Math.sin(I);
  const x=(cw*cO-sw*sO*cI)*xp+(-sw*cO-cw*sO*cI)*yp;
  const y=(cw*sO+sw*cO*cI)*xp+(-sw*sO+cw*cO*cI)*yp;
  const z=(sw*sI)*xp+(cw*sI)*yp;
  return [x,z,-y];
}
function elems(b,T){
  if(b.id==='moon'){const d=T*36525;return{a:384400,e:.0549,I:5.145*D2R,O:(125.1228-.0529538083*d)*D2R,w:(318.0634+.1643573223*d)*D2R,M:(115.3654+13.0649929509*d)*D2R}}
  const q=b.el,a=(q[0]+q[1]*T)*AU,e=q[2]+q[3]*T,I=(q[4]+q[5]*T)*D2R,L=(q[6]+q[7]*T)*D2R,wp=(q[8]+q[9]*T)*D2R,O=(q[10]+q[11]*T)*D2R;
  return{a,e,I,O,w:wp-O,M:L-wp};
}
function posOf(b,T){const k=elems(b,T);let M=k.M%TAU;if(M>Math.PI)M-=TAU;if(M<-Math.PI)M+=TAU;return rot(k.a,k.e,k.I,k.w,k.O,kepler(M,k.e))}


const NOISE=`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
vec3 ns=.142857142857*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 nr=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nr.x;p1*=nr.y;p2*=nr.z;p3*=nr.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float fbm(vec3 p,int o){float s=0.,a=.5;for(int i=0;i<9;i++){if(i>=o)break;s+=a*snoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 hash3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float craters(vec3 p){vec3 i=floor(p),f=fract(p);float h=0.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(float(x),float(y),float(z));vec3 o=hash3(i+g);
vec3 d=g+o-f;float r=length(d)/(.16+.3*o.z);if(o.x<.55&&r<2.){h+=(r<1.?(r*r-1.)*.7:0.)+exp(-pow((r-1.)*4.5,2.))*.3+(r>1.?exp(-(r-1.)*3.)*.06:0.);}}
return h;}
float ringD(float r){float d=0.;
d+=smoothstep(74500.,76500.,r)*(1.-smoothstep(91800.,92200.,r))*.16;
d+=smoothstep(92000.,93000.,r)*(1.-smoothstep(117300.,117600.,r))*.92;
d+=smoothstep(122100.,122500.,r)*(1.-smoothstep(136500.,136800.,r))*.6;
d*=1.-(smoothstep(133350.,133450.,r)-smoothstep(133700.,133800.,r));
d+=exp(-pow((r-140180.)/140.,2.))*.55;
d*=.72+.18*sin(r*.0021)*sin(r*.00071+1.)+.1*sin(r*.0117)+.06*sin(r*.043);
return clamp(d,0.,1.);}
`;


// space.js
const cv=$('cv'), V=THREE.Vector3, clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)), ease=t=>t*t*(3-2*t)
let R3
try{ R3=new THREE.WebGLRenderer({canvas:cv,antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance'}) }
catch(e){$('lmsg').textContent='WebGL 2 дэмждэг хөтөч дээр нээнэ үү.';throw e}
R3.autoClear=false
R3.setPixelRatio(Math.min(devicePixelRatio||1,2,2000/Math.min(innerWidth,2000)))
const textures={},pending={},loader=new THREE.TextureLoader()
function acquire(id){
 if(!textures[id]){
  let done
  pending[id]=new Promise(r=>done=r)
  const t=loader.load(ASSET[id],()=>done(true),undefined,()=>done(false))
  t.wrapS=THREE.RepeatWrapping
  if(['rock','gravel','stone','cliff','snow','cliffN','snowN','rockN','gravelN'].includes(id))t.wrapT=THREE.RepeatWrapping
  t.anisotropy=Math.min(4,R3.capabilities.getMaxAnisotropy())
  textures[id]=t
 }
 return textures[id]
}
const scene=new THREE.Scene(),bg=new THREE.Scene()
const camera=new THREE.PerspectiveCamera(50,1,0.01,1e12),bgCam=new THREE.PerspectiveCamera(50,1,.01,5000)
const basicVS=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 P,N,localP;
varying vec2 tc;
void main(){
 vec4 w=modelMatrix*vec4(position,1.);
 P=w.xyz; N=normalize(mat3(modelMatrix)*normal); localP=position;tc=uv;
 gl_Position=projectionMatrix*viewMatrix*w;
 #include <logdepthbuf_vertex>
}`
const commonFS=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 P,N,localP;
varying vec2 tc;
uniform vec3 lightDir,air,axis,center;
uniform float time,rad;
uniform sampler2D albedo,nightMap,weather;
uniform float cloudOffset;
float rings(float r){
 float bands=.88+.07*cos(r*.003)*sin(r*.0012)+.055*cos(r*.014)+.045*cos(r*.051);
 float d=.21*smoothstep(74500.,78000.,r)+.76*smoothstep(91200.,92500.,r)-.91*smoothstep(117350.,117660.,r)+.71*smoothstep(122040.,122560.,r)-.77*smoothstep(136400.,136900.,r);
 d*=1.-(smoothstep(133300.,133490.,r)-smoothstep(133690.,133900.,r));
 return clamp(d*bands+.55*exp(-abs(r-140180.)/90.),0.,1.);
}
vec3 shadeN(vec3 n,float h){
 vec3 dx=dFdx(P),dy=dFdy(P),R1=cross(dy,n),R2=cross(n,dx);
 float det=dot(dx,R1);
 return normalize(n-(dFdx(h)*R1+dFdy(h)*R2)*sign(det)/max(abs(det),.00001));
}
`
const globeFS=commonFS+`
 #if BODY==10
 ${NOISE}
 // PIA11707's black southern margin is missing data. Use the continuous
 // coverage above it, then blend to a synthetic cap in sphere coordinates.
 vec3 plutoSurface(vec3 spherePos,vec2 uv,vec3 observed){
  vec3 p=normalize(spherePos);
  float ice=fbm(p*4.3+13.,5);
  float margin=.351+.011*(ice+.64);
  float valid=smoothstep(margin,margin+.075,uv.y);
  vec2 loc=p.xz*mat2(.09,-.08,.08,.09)+vec2(.58,.729)+ice*.018;
  vec3 polar=texture2D(albedo,loc).rgb;
  vec3 coarse=textureLod(albedo,loc,4.).rgb;
  float ridge=fbm(p*38.+ice,4);
  float fields=smoothstep(-.45,.42,ice+.3*ridge);
  vec3 frost=mix(vec3(.402,.27,.246),vec3(.758,.677,.627),fields*.77+.115)
     +(polar-coarse)*.87+.086*ridge+.026*snoise(p*435.);
  frost=mix(frost,vec3(.784,.717,.66)+.12*ridge,smoothstep(.86,1.,-p.y)*.54);
  return mix(frost,observed,valid);
 }
 #endif
void main(){
 vec3 n=normalize(N),v=normalize(-P),L=normalize(lightDir);
 float lum=dot(n,L),nv=clamp(dot(n,v),0.,1.);
 float rim=1.-nv, soft=smoothstep(-.14,.36,lum);
 vec3 m=texture2D(albedo,tc).rgb;
 #if BODY==10
 m=plutoSurface(localP,tc,m);
 #endif
 #if BODY==1 || BODY==4 || BODY==5 || BODY==10
 float h=dot(m,vec3(.32,.55,.13));
 vec3 nn=shadeN(n,rad*.00074*h);
 float relief=clamp((dot(nn,L)-lum)*1.75,-.28,.21);
 lum+=relief*smoothstep(-.02,.16,lum);
 #endif
 #if BODY==3
 vec2 uvC=tc+vec2(cloudOffset,0.);
 float cloud=texture2D(weather,uvC).r;
 float sh=texture2D(weather,uvC+vec2(-.0016,.0011)).r;
 float water=smoothstep(.02,.1,m.b-m.r)*(1.-smoothstep(.22,.6,m.g));
 vec3 ocean=vec3(.025,.105,.22)+m*vec3(.32,.55,.71);
 m=mix(m*vec3(1.03,1.02,.99),ocean*.83,water);
 float sunSpot=max(dot(normalize(L+v),n),0.);
 m+=vec3(1.,.91,.76)*water*(pow(sunSpot,135.)*.40+pow(sunSpot,19.)*.115);
 m*=1.-.49*sh;
 m=mix(m,vec3(1.,1.,1.)*(.86+.27*cloud),min(1.,pow(cloud,1.08)*1.25));
 vec3 atmo=vec3(.05,.25,.61)*pow(rim,1.55)+vec3(.5,.8,1.)*pow(rim,5.)*.86;
 vec3 lit=m*vec3(1.,1.01,1.03)*(pow(max(lum,0.),.56)*1.01+.018);
 lit+=atmo*soft+vec3(.019,.045,.093)*soft;
 lit+=vec3(.32,.105,.04)*exp(-abs(lum-.015)*15.)*(.07+cloud*.7+rim*.22);
 vec3 city=texture2D(nightMap,tc).rgb;
 vec3 dark=vec3(.006,.011,.029)+m*vec3(.027,.04,.074)+(city*city*1.22+city*.74)*vec3(1.48,1.21,.87)*(1.-cloud*.6);
 vec3 rgb=mix(dark,lit,smoothstep(-.085,.145,lum));
 rgb+=vec3(.05,.16,.37)*pow(rim,4.)*(1.-soft)*.48;
 #else
 #if BODY==9
 m=mix(m,m.ggg*vec3(.86,1.13,1.5),.39);
 #endif
 #if BODY==6 || BODY==7
 m=(m-.5)*1.13+.52;
 #endif
 float shade=1.;
 #if BODY==7
 float den=dot(L,axis);
 if(abs(den)>.0001){
  float dist=dot(center-P,axis)/den;
  if(dist>0.)shade=1.-.8*rings(length(P+L*dist-center));
 }
 #endif
 vec3 rgb=m*(.036+1.10*pow(max(0.,lum),.54)*shade);
 rgb+=m*vec3(.01,.016,.025)+air*(.2*pow(rim,2.)+.45*pow(rim,6.))*soft;
 rgb+=vec3(.016,.021,.03)*pow(rim,4.);
 #endif
 gl_FragColor=vec4(rgb,1.);
 #include <logdepthbuf_fragment>
}`
const atmosphereFS=commonFS+`
void main(){
 vec3 v=normalize(-P);
 float d=length(cross(center,v))/rad;
 float lum=dot(normalize(N),normalize(lightDir));
 float power=exp(-max(d-1.,0.)*92.)*smoothstep(.982,1.001,d)*(1.-smoothstep(1.036,1.06,d));
 vec3 rgb=air*(.115+smoothstep(-.26,.47,lum)*.93)*power;
 gl_FragColor=vec4(rgb,1.);
 #include <logdepthbuf_fragment>
}`
const starFS=commonFS+NOISE+`
void main(){
 vec3 p=normalize(localP);
 float a=texture2D(albedo,tc).r;
 float f=fbm(p*9.+vec3(time*.013),5);
 float g=snoise(p*88.+f+time*.06);
 float noise=snoise(p*205.+time*.12);
 float val=clamp(.50+f*.32+g*.16+noise*.096+(a-.8)*.53,0.,1.);
 float mu=max(dot(normalize(N),normalize(-P)),0.);
 vec3 c=mix(vec3(.72,.095,.012),vec3(1.32,.71,.11),smoothstep(.1,.64,val));
 c+=vec3(.7,.63,.41)*smoothstep(.53,.93,val);
 float spot=smoothstep(.66,.87,snoise(p*6.+1.5)+.14*g)*(1.-smoothstep(.44,.79,abs(p.y)));
 c*=(1.-.83*spot)*(.64+.36*pow(mu,.4));
 c+=vec3(1.,.37,.03)*pow(1.-mu,4.);
 gl_FragColor=vec4(c,1.);
 #include <logdepthbuf_fragment>
}`
const ringFS=commonFS+`
void main(){
 float r=length(localP.xy),d=rings(r);if(d<.006)discard;
 vec3 L=normalize(lightDir),O=P-center;
 float t=dot(O,L);
 float shadow=t<0.?smoothstep(.92,1.02,length(O-L*t)/rad):1.;
 float front=dot(axis,L)*dot(axis,-P);
 float s=front>0.?.95:.64;
 vec3 c=mix(vec3(.56,.50,.43),vec3(.99,.90,.74),smoothstep(84000.,99500.,r));
 c=mix(c,vec3(.85,.79,.71),smoothstep(118000.,128000.,r));
 gl_FragColor=vec4(c*s*(.08+.92*shadow),pow(d,.72));
 #include <logdepthbuf_fragment>
}`
const sphere=new THREE.SphereGeometry(1,192,112),sun=byId.sun
function mesh(parent,geom,uniforms,fragmentShader,options={}){
 const m=new THREE.Mesh(geom,new THREE.ShaderMaterial({uniforms,vertexShader:basicVS,fragmentShader,...options}));parent.add(m);return m
}
B.forEach((b,i)=>{
 const tilt=b.tiltG=new THREE.Group(),grp=b.grp=new THREE.Group(),spin=b.spin=new THREE.Group()
 scene.add(grp);grp.add(tilt);tilt.add(spin)
 const air=[[0,0,0],null,[.61,.42,.21],[.16,.51,1.1],null,[.27,.12,.055],[.19,.15,.12],[.28,.22,.15],[.22,.48,.55],[.21,.43,.67],[.045,.13,.23]][i]
 let U=b.U={center:{value:grp.position},axis:{value:new V()},lightDir:{value:new V()},air:{value:new V(...(air||[0,0,0]))},time:{value:0},rad:{value:b.R},albedo:{value:acquire(b.id)},nightMap:{value:acquire('night')},weather:{value:acquire('clouds')},cloudOffset:{value:0}}
 b.mesh=mesh(spin,sphere,U,i===0?starFS:globeFS,{defines:{BODY:i}})
 b.mesh.scale.set(b.R,b.R*(1-(b.fl||0)),b.R)
 if(air&&i!==0){
  b.halo=mesh(tilt,sphere,U,atmosphereFS,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})
  b.halo.scale.copy(b.mesh.scale).multiplyScalar(1.06)
 }
 if(i===7){
  b.ring=mesh(tilt,new THREE.RingGeometry(74000,141000,384),U,ringFS,{side:THREE.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true})
  b.ring.rotation.x=-Math.PI*.5;b.ring.renderOrder=2
 }
})
const halo=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
 uniforms:{r:{value:1},t:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:basicVS,fragmentShader:commonFS+NOISE+`
 uniform float r,t;
 void main(){
  float d=length(localP.xy),q=max(0.,d/r-1.);
  float a=atan(localP.y,localP.x);
  float rays=snoise(vec3(cos(a)*16.,sin(a)*16.,t*.025+q*.95))*.36+.62;
  float g=(.5*exp(-q*4.)+.18*exp(-q*.76)+.42*exp(-q*26.))*(1.-smoothstep(.63,1.,d));
  g*=.8+.48*rays;
  gl_FragColor=vec4(vec3(1.,.46,.135)*g,1.);
  #include <logdepthbuf_fragment>
 }`
}))
sun.grp.add(halo)
const domeVS=`varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const dome=new THREE.Mesh(new THREE.SphereGeometry(1400,60,32),new THREE.ShaderMaterial({
 uniforms:{sky:{value:acquire('space')},opacity:{value:1}},side:THREE.BackSide,depthWrite:false,depthTest:false,vertexShader:domeVS,
 fragmentShader:`varying vec3 vD;uniform sampler2D sky;uniform float opacity;
 void main(){
  vec3 p=normalize(vD);
  vec2 t=vec2(atan(p.z,p.x)*.15915494+.5,asin(clamp(p.y,-1.,1.))*.31830988+.5);
  vec3 c=texture2D(sky,t).rgb;
  c=pow(c,vec3(1.08))*vec3(.68,.84,1.15)+vec3(.005,.011,.026);
  gl_FragColor=vec4(c*opacity,1.);
 }`
}))
bg.add(dome)
function randomizer(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
{
 const rnd=randomizer(45),points=[],shine=[]
 for(let i=0;i<19500;i++){
  const a=TAU*rnd(),y=rnd()*2-1,d=Math.sqrt(1-y*y)*950
  points.push(d*Math.cos(a),y*950,d*Math.sin(a))
  shine.push(.06+Math.pow(rnd(),5)*.8)
 }
 const g=new THREE.BufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setAttribute('shine',new THREE.Float32BufferAttribute(shine,1))
 const stars=new THREE.Points(g,new THREE.ShaderMaterial({
   uniforms:{dpi:{value:R3.getPixelRatio()}},depthTest:false,depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
   vertexShader:`attribute float shine;uniform float dpi;varying float f;void main(){f=shine;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=dpi*(1.4+f*4.);}`,
   fragmentShader:`varying float f;void main(){vec2 p=gl_PointCoord-.5;float d=dot(p,p);gl_FragColor=vec4(mix(vec3(.61,.76,1.),vec3(1.,.95,.85),f)*f*(exp(-d*30.)+.08*exp(-d*8.)),1.);}`
 }))
 stars.renderOrder=10;bg.add(stars)
}



// orbits.js
// Eccentric anomaly parametrizes the orbital ellipse as a transformed unit circle.
// Use the same epoch for the plane, its focus and the orbiting body's marker.
const orbG=new THREE.Group();scene.add(orbG)
const orbitGeo=new THREE.BufferGeometry()
const NSEG=2048
const circlePoints=new Float32Array(3*NSEG)
for(let j=0;j<NSEG;j++){
 circlePoints[j*3]=Math.cos(j*TAU/NSEG)
 circlePoints[j*3+1]=Math.sin(j*TAU/NSEG)
}
orbitGeo.setAttribute('position',new THREE.BufferAttribute(circlePoints,3))
function buildOrbit(b,T){
 if(!b.orb){
  b.orb=new THREE.LineLoop(orbitGeo,new THREE.LineBasicMaterial({color:b.c,transparent:true,opacity:.5,depthWrite:false}))
  b.orb.frustumCulled=b.orb.matrixAutoUpdate=false
  orbG.add(b.orb)
 }
 const k=elems(b,T)
 const a=rot(k.a,0,k.I,k.w,k.O,0)
 const d=rot(k.a*Math.sqrt(1-k.e*k.e),0,k.I,k.w,k.O,Math.PI*.5)
 b.orb.matrix.set(a[0],d[0],0,0,a[1],d[1],0,0,a[2],d[2],1,0,0,0,0,1)
 b.orbA=k.a;b.orbT=T;b.ecc=k.e
}
function orbitAt(b,origin){
 const e=b.orb.matrix.elements
 e[12]=origin.x-b.ecc*e[0]
 e[13]=origin.y-b.ecc*e[1]
 e[14]=origin.z-b.ecc*e[2]
 b.orb.matrixWorldNeedsUpdate=true
}



// climate.js
// Weather in the simulated atmosphere only. Both panoramas stay photographic.
const weatherKinds={
 mars:'Тоосон шуурга',jupiter:'Аянгатай шуурга',saturn:'Аянгатай шуурга',
 uranus:'Хүчтэй салхи',neptune:'Хүчтэй салхи'
}
// The switch only overrides the current visit, including camera resets.
let weatherActive=false
function weatherButton(){
 const b=surface,bt=$('climate'),label=weatherKinds[b.id]
 bt.hidden=panorama||!label
 if(bt.hidden)return
 const on=weatherActive
 bt.setAttribute('aria-pressed',on)
 bt.title=on?'Тайван үе рүү буцах':label+' харуулах'
 const glyph=b.T===6||b.T===7?'<path d="M13 2 4 14h7l-1 8 10-13h-8Z"/>':'<path d="M3 8h10a3 3 0 1 0-3-3 M2 12h17a2.5 2.5 0 1 0-2.5-2.5 M4 16h10a3 3 0 1 1-3 3"/>'
 bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+glyph+'</svg>'+label+'<span aria-hidden="true">'+(on?'Асаалттай':'Унтраалттай')+'</span><i></i>'
 localize(bt)
}
$('climate').onclick=()=>{
 if(!surface||panorama||!weatherKinds[surface.id])return
 weatherActive=!weatherActive
 site.nextFlash=performance.now()*.001+1.16
 site.flashAt=-100
 site.dustStart=performance.now()*.001
 weatherButton()
}
function airStep(b,U,p){
 const now=performance.now()*.001
 if(!site.airClock){
  site.airClock=now;site.dustStart=now;site.windAge=0;site.nextFlash=now+1.5;site.flashAt=-100
 }
 const dt=Math.min(.28,now-site.airClock);site.airClock=now
 const on=weatherActive
 const a=U.squall.value+=((on?1:0)-U.squall.value)*(1-Math.exp(-dt*2.6))
 // Keep gusts continuous after slow frames without tying them to input events.
 site.windAge+=Math.min(dt,.067)*(1+a*(b.T===9?3.6:2.45))
 U.time.value=giant(b)?site.windAge:elapsed
 U.airAge.value=now-site.dustStart
 if(b.id==='mars'&&site.sandVeil)site.sandVeil.visible=a>.005
 if(b.T!==6&&b.T!==7)return
 if(on&&now>=site.nextFlash){
  const offset=groundYaw+(Math.random()-.5)*.99
  const dist=4.1+Math.random()*3.7
  U.discharge.value.set(p.x-Math.sin(offset)*dist,.09,p.z-Math.cos(offset)*dist)
  site.flashAt=now;site.nextFlash=now+5.1+4.7*Math.random()
 }
 // A single local pulse with a long tail, no rapid flicker or full-screen flash.
 const t=Math.max(0,now-site.flashAt)
 U.charge.value=on?Math.min(1,t/.103)*Math.exp(-Math.max(0,t-.13)*3.3)*(reduced?.74:1):0
}
const dustGLSL=`
 uniform float squall,airAge;
 uniform highp sampler3D dustField;
 float grains(vec3 p){return textureLod(dustField,p,0.).r;}
 vec3 dustFront(vec3 c,vec3 eye,vec3 ray,float distanceM){
  if(squall<.002)return c;
  vec3 clearAir=c;
  // Accumulate drifting dust at different depths. Terrain cuts off the ray.
  float optical=0.;
  vec3 wind=vec3(airAge*5.2,0.,airAge*.54);
  float t=0.;
  for(int j=0;j<13;j++){
   float stepLen=min(1.8+.33*t,distanceM-t);
   if(stepLen<=.0)break;
   vec3 p=eye+ray*(t+stepLen*.5);
   vec3 u=(p-wind)*vec3(.005,.019,.005);
   float cloud=grains(u+vec3(.13,.4,.54));
   float swirl=grains(u*3.15+vec3(.3,airAge*.022,.23));
   float dust=smoothstep(.26,.79,cloud*.72+swirl*.28);
   optical+=stepLen*(.0038+(.003+.047*dust*dust)*exp(-max(p.y-.5,0.)*.23));
   t+=stepLen;
  }
  // A moving dust column in the valley, with a crooked expanding core.
  vec2 origin=vec2(12.*sin(airAge*.113)-6.,-42.+3.*cos(airAge*.17));
  float closest=dot(origin-eye.xz,ray.xz)/max(.01,dot(ray.xz,ray.xz));
  float plume=0.;
  if(closest>0.&&closest<distanceM+7.&&length(eye.xz+ray.xz*closest-origin)<11.){
   for(int i=0;i<17;i++){
    float t1=closest-7.+float(i)*.88;
    if(t1<0.||t1>distanceM)continue;
    vec3 p=eye+ray*t1;
    float h=clamp((p.y+.28)/19.,0.,1.);
    vec2 q=p.xz-origin-vec2(h*h*4.6+.49*sin(h*7.+airAge*1.2),.53*sin(h*4.+airAge));
    float spin=airAge*1.78-3.4*h;
    vec2 r=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    float wisps=grains(vec3(r*.058,p.y*.066-airAge*.093));
    float radius=.66+2.2*h+2.1*exp(-h*15.);
    float v=length(q)/radius;
    plume+=(1.-smoothstep(.31,1.37,v+.71*(wisps-.5)))*(.077+.36*wisps)*(1.-smoothstep(.47,1.,h));
   }
  }
  vec3 dustColor=mix(vec3(.73,.361,.164),vec3(.99,.667,.362),clamp(ray.y+.14,0.,1.));
  c=mix(c*vec3(.86,.77,.72),dustColor,1.-exp(-optical));
  c=mix(c,vec3(.94,.582,.296),1.-exp(-plume));
  return mix(clearAir,c,squall);
 }
`
function movingSand(U){
 const r=randomizer(813),g=new THREE.BufferGeometry(),vertices=[],factors=[]
 for(let i=0;i<1800;i++){
  const x=r(),y=r(),z=r(),v=r()
  vertices.push(x,y,z,x,y,z);factors.push(0,v,1,v)
 }
 g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
 g.setAttribute('trail',new THREE.Float32BufferAttribute(factors,2))
 const m=site.sandVeil=new THREE.LineSegments(g,new THREE.ShaderMaterial({
  uniforms:U,transparent:true,depthWrite:false,
  vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   uniform float airAge;
   attribute vec2 trail;
   varying float weight;
   void main(){
    vec3 box=vec3(23.,6.,23.);
    vec3 p=position*box+vec3(airAge*(4.8+2.4*trail.y),.33*sin(airAge*3.+19.*position.x),airAge*.73);
    p=mod(p-cameraPosition+box*.5,box)-box*.5;
    weight=(1.-smoothstep(5.,11.,length(p)))*smoothstep(.34,1.5,length(p))*(.08+.29*trail.y);
    p+=vec3(.075+.139*trail.y,.006,.027)*trail.x;
    gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
    #include <logdepthbuf_vertex>
   }`,
  fragmentShader:`
   #include <logdepthbuf_pars_fragment>
   uniform float squall;varying float weight;
   void main(){
    gl_FragColor=vec4(1.,.793,.559,squall*weight);
    #include <logdepthbuf_fragment>
   }`
 }))
 m.frustumCulled=false;m.layers.set(1);m.visible=false;groundScene.add(m)
}



// materials.js
// Track the walker in snapped light-space steps. A stationary object keeps
// exactly the same texel alignment when the inner maps move to a new region.
function terrainLights(U){
 const caster=new THREE.ShaderMaterial({
  vertexShader:`varying float rock; void main(){
    vec4 v=vec4(position,1.);
    rock=0.;
    #ifdef USE_INSTANCING
      rock=1.;
      v=instanceMatrix*v;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*v;
  }`, fragmentShader:`varying float rock; void main(){
   if(rock<.5&&gl_FrontFacing)discard;
   gl_FragColor=vec4(1.);
  }`,
  // The relief is a solid height field. Its light-facing faces must never
  // occlude themselves, especially on rims seen at a grazing angle.
  side:THREE.DoubleSide,colorWrite:false
 })
 site.caster=caster
 const lightCam=new THREE.OrthographicCamera(-1,1,1,-1,1,2000)
 lightCam.position.copy(U.lightDir.value).multiplyScalar(990);lightCam.lookAt(0,0,0)
 lightCam.updateMatrixWorld()
 const localEye=new V(),centers=[]
 const widths=[24,120,560],sizes=[2048,1536,1280]
 site.maps=sizes.map((size,i)=>{
  const rt=new THREE.WebGLRenderTarget(size,size,{depthTexture:new THREE.DepthTexture(size,size,THREE.UnsignedIntType)})
  U['depth'+i]={value:rt.depthTexture}
  U['proj'+i]={value:new THREE.Matrix4()}
  centers.push([Infinity,Infinity])
  return rt
 })
 site.trackLight=pos=>{
  localEye.copy(pos).applyMatrix4(lightCam.matrixWorldInverse)
  for(let i=0;i<3;i++){
   const half=widths[i]*.5,snap=half*.5
   const x=i===2?0:Math.round(localEye.x/snap)*snap,y=i===2?0:Math.round(localEye.y/snap)*snap
   if(x===centers[i][0]&&y===centers[i][1])continue
   centers[i]=[x,y]
   lightCam.left=x-half;lightCam.right=x+half;lightCam.top=y+half;lightCam.bottom=y-half
   lightCam.updateProjectionMatrix()
   U['proj'+i].value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse)
   site.sky.visible=false;groundScene.overrideMaterial=caster
   R3.setRenderTarget(site.maps[i]);R3.clear();R3.render(groundScene,lightCam)
   R3.setRenderTarget(null);groundScene.overrideMaterial=null;site.sky.visible=true
  }
 }
}
const soilFS=commonFS+`
 #if BODY==5
  ${dustGLSL}
 #endif
 uniform sampler2D grit,crags,sand,face,faceN,gravelN,rockN,snow,snowN;
 uniform highp sampler2D depth0,depth1,depth2;
 uniform mat4 proj0,proj1,proj2;
 #ifndef STONE
  uniform highp sampler3D strataNoise;
  uniform sampler2D field;
  float rockField(vec3 q){return texture(strataNoise,q).r-.5;}
 #endif
 uniform vec3 soil,fog;
 uniform float haze;
 varying float shade;
 // A continuous quadratic B-spline, including the fractional pixel offset.
 vec3 weights(float d){
  return vec3(.5*(.5-d)*(.5-d),.75-d*d,.5*(.5+d)*(.5+d));
 }
 float shadow(highp sampler2D tex,vec3 p,float width,vec2 slope){
  float size=float(textureSize(tex,0).x);
  vec2 pix=p.xy*size,offset=fract(pix)-.5;
  ivec2 center=ivec2(floor(pix));
  vec3 kx=weights(offset.x),ky=weights(offset.y);
  float dz=width/(size*1999.);
  float bias=dz*(.46+.24*length(slope))+.00000036;
  float a=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
   ivec2 tap=ivec2(x,y);
   float z=p.z+dot(slope,vec2(tap)-offset)*dz-bias;
   float delta=texelFetch(tex,center+tap,0).r-z;
   a+=kx[x+1]*ky[y+1]*smoothstep(-bias*.66,bias*.66,delta);
  }
  return a;
 }
 float maskAt(vec3 p){return 1.-smoothstep(.32,.49,max(abs(p.x-.5),abs(p.y-.5)));}
 float visibility(vec3 n){
  vec3 p=(proj0*vec4(P,1.)).xyz*.5+.5;
  vec3 q=(proj1*vec4(P,1.)).xyz*.5+.5;
  vec3 r=(proj2*vec4(P,1.)).xyz*.5+.5;
  vec3 normal=normalize(cross(dFdx(P),dFdy(P)));
  float side=dot(normal,lightDir);
  vec2 slope=(proj0*vec4(normal,0.)).xy*12./max(.27,side);
  float a=maskAt(p),b=maskAt(q),c=maskAt(r);
  float v=1.;
  if(b<1.&&c>0.)v=mix(1.,shadow(depth2,r,560.,slope),c);
  if(a<1.&&b>0.)v=mix(v,shadow(depth1,q,120.,slope),b);
  if(a>0.)v=mix(v,shadow(depth0,p,24.,slope),a);
  return v*smoothstep(-.155,.095,dot(n,lightDir));
 }
 void main(){
  vec3 v=normalize(cameraPosition-P),N0=normalize(N);
  float d=distance(cameraPosition,P);
  vec2 p=P.xz;
  float ice=0.;
  vec3 base=soil;
  vec3 n=N0;
  #ifdef STONE
    vec3 fn=normalize(cross(dFdx(P),dFdy(P)));
    n=normalize(mix(n,fn,.32));N0=n;
    vec3 w=pow(abs(n),vec3(4.));
    w/=max(.001,dot(w,vec3(1.)));
    vec3 q=P*.49;
    float a=dot(w,vec3(texture2D(face,q.zy).r,texture2D(face,q.xz).r,texture2D(face,q.xy).r));
    float b=texture2D(sand,P.xz+vec2(.64,.44)*P.y).r;
    float tone=.50+a+(.45*b);
    // Use mip-filtered surface normals. Differentiating a grainy colour
    // sample gave a two-by-two pixel checkerboard on close boulders.
    vec2 nx=texture2D(faceN,q.zy).xy*2.-1.;
    vec2 ny=texture2D(faceN,q.xz).xy*2.-1.;
    vec2 nz=texture2D(faceN,q.xy).xy*2.-1.;
    vec3 relief=w.x*vec3(0.,nx.yx)+w.y*vec3(ny.x,0.,ny.y)+w.z*vec3(nz,0.);
    n=normalize(n+.42*(relief-n*dot(relief,n)));
    base*=tone*shade;
    #if BODY==3 || BODY==10
     ice=smoothstep(.55,.98,N0.y+(a-.4)*.83);
     base=mix(base*.48,vec3(.92,.96,1.)*(.83+.4*a),ice);
    #elif BODY==2
     base*=vec3(.75,.65,.52);
    #elif BODY==5
     base=mix(vec3(.29,.16,.11),base*.86,smoothstep(.24,.96,shade))*(.88+.24*a);
    #endif
  #else
    // The broad field is continuous in world space, including the vertical
    // faces. Bend the detail coordinates and replace small tiles in the distance.
    vec3 hP=P+vec3(.31*P.z,.04*P.x,-.31*P.x);
    float region=rockField(hP*.00121+vec3(.05,.25,.36));
    float seam=rockField(hP*.0047+vec3(.7,.21,.88)+region*.087);
    float fracture=rockField(hP*.0173+vec3(.38,.31,.54)+seam*.082);
    float flake=rockField(hP*.057+fracture*.108);
    float farMix=smoothstep(16.,88.,d);
    vec2 bend=vec2(region,seam)*8.7+vec2(fracture,flake)*.52;
    vec2 tp=p+bend;
    float s=mix(texture2D(crags,tp*.021).r,.46+seam*.69+fracture*.55,farMix);
    float patchiness=mix(texture2D(crags,tp.yx*.0068).g,.44+region,farMix);
    float dust=smoothstep(.18,.58,.77*s+.36*patchiness);
    vec2 uv=vec2(.83*p.x+.56*p.y,-.56*p.x+.83*p.y)+bend*.063;
    float mixG=clamp(.07+dust*.84,0.,1.);
    #if BODY==1 || BODY==4
     mixG*=.46;
    #endif
    vec2 fine=uv*.55,coarse=(p+bend*.17)*.224;
    float a=texture2D(sand,fine).r;
    float b=texture2D(grit,coarse).r;
    vec2 offset=mix(texture2D(gravelN,fine).xy,texture2D(rockN,coarse).xy,mixG)*2.-1.;
    float tint=mix(.56+.78*a,.53+1.15*b,mixG)*(.82+s*.49)*(.82+patchiness*.51);
    tint=mix(tint,.92+.49*region+.55*seam+.58*fracture+.37*flake,farMix);
    vec2 stony=tp*.078+vec2(.035,.041)*P.y;
    float cliff=texture2D(face,stony).r;
    vec3 weights3=pow(abs(N0),vec3(3.));
    weights3/=max(.001,dot(weights3,vec3(1.)));
    vec3 stoneP=(P+vec3(bend.x,fracture*2.6+seam*6.,bend.y))*.026;
    float outcrop=dot(weights3,vec3(texture2D(face,stoneP.zy).r,texture2D(face,stoneP.xz).r,texture2D(face,stoneP.xy).r));
    cliff=mix(cliff,outcrop,farMix);
    float slopes=smoothstep(.075,.52,1.-n.y);
    #if BODY==3 || BODY==10
     vec2 st=p*.155;
     vec3 white=texture2D(snow,st).rgb;
     ice=smoothstep(.06,.39,white.r*.64+.53*s-.23*b-.57*slopes-.13);
     #if BODY==10
      ice=mix(.4,1.,ice);
      base=mix(vec3(.68,.33,.22),vec3(.97,.86,.76),dust);
     #else
      base=vec3(.52,.42,.34);
     #endif
     offset=mix(offset,texture2D(snowN,st).xy*2.-1.,ice);
     base=mix(base*tint,white*vec3(1.15,1.18,1.23),ice);
    #else
     base*=tint;
    #endif
    #if BODY==2
     slopes=max(slopes,smoothstep(.33,.59,s));
    #endif
    base*=mix(1.,.47+1.09*cliff,slopes);
    offset=mix(offset,texture2D(faceN,stony).xy*2.-1.,slopes)*(1.-farMix);
    vec3 crag=weights3.x*vec3(0.,texture2D(faceN,stoneP.zy).yx*2.-1.)+
              weights3.y*vec3(texture2D(faceN,stoneP.xz).x*2.-1.,0.,texture2D(faceN,stoneP.xz).y*2.-1.)+
              weights3.z*vec3(texture2D(faceN,stoneP.xy).xy*2.-1.,0.);
    n=normalize(n+vec3(offset.x,0.,offset.y)*.54+farMix*(crag-n*dot(crag,n))*.38);
    #if BODY==5
     // Uneven sediment beds, cut through by vertical erosion channels.
     float h=P.y+.021*P.x-.014*P.z+region*8.+seam*3.2+fracture*.97+flake*.27;
     float bed=texture2D(field,vec2(h*.39+48.,.5)/256.).r;
     float band=texture2D(field,vec2(h*1.61+18.,17.5)/256.).r;
     float crack=rockField(vec3(stoneP.x*.66,P.y*.0021,stoneP.z*.66)+seam*.045);
     float cut=1.-smoothstep(.003,.066,abs(crack+.055));
     vec3 stone=mix(vec3(.43,.198,.117),vec3(.87,.54,.315),clamp(.51+region+.7*seam+.34*(bed-.5),0.,1.));
     stone*=(.75+.58*cliff+.47*fracture+.31*flake+.135*(band-.5))*(1.-.26*cut*slopes);
     base=mix(base,stone,smoothstep(1.6,9.5,P.y+region*5.+fracture*2.));
    #elif BODY==2
     vec3 flow=vec3(.009*(P.x-.21*P.z),P.y*.0027,P.z*.0031)+vec3(.49,.27,.18);
     float lava=rockField(flow+seam*.052+fracture*.016);
     float tongue=smoothstep(-.046,.041,lava+.37*seam+.16*flake);
     vec3 basalt=mix(vec3(.295,.154,.081),vec3(.671,.396,.174),.82*tongue+.18*dust);
     basalt*=.85+.43*cliff+.36*region+.46*fracture+.38*flake;
     base=mix(base,basalt,smoothstep(1.5,11.,P.y+seam*7.+fracture*4.));
    #endif
  #endif
  float sh=visibility(N0);
  float ndl=clamp(dot(n,lightDir),0.,1.);
  vec3 amb,beam;
  #if BODY==1 || BODY==4
   amb=vec3(.088,.094,.114);
   beam=vec3(1.14,1.1,1.06)*pow(ndl,.57);
   base*=.94;
  #elif BODY==10
   amb=vec3(.27,.29,.39);
   beam=vec3(.98,.92,.84)*pow(ndl,.73);
  #elif BODY==2
   amb=vec3(.69,.50,.28);
   beam=vec3(.63,.46,.26)*(.19+.75*ndl);
   sh=.54+.46*sh;
  #elif BODY==3
   amb=vec3(.32,.38,.47);
   beam=vec3(.94,.857,.777)*ndl;
  #else
   amb=vec3(.37,.26,.23);
   beam=vec3(1.13,1.04,.94)*pow(ndl,.8);
  #endif
  vec3 c=base*(amb*(.62+.38*max(n.y,0.))+beam*sh);
  c+=ice*vec3(1.,.92,.84)*sh*.48*pow(max(dot(v,reflect(-lightDir,n)),0.),38.);
  vec3 horizon=fog;
  #if BODY==5
    horizon+=vec3(.1,.14,.18)*pow(max(0.,dot(-v,lightDir)),10.);
  #endif
  c=mix(c,horizon,1.-exp(-haze*d));
  #if BODY==5
   c=dustFront(c,cameraPosition,-v,d);
  #endif
  gl_FragColor=vec4(c,1.);
  #include <logdepthbuf_fragment>
 }`
function materials(U,b,g){
 U.strataNoise={value:stormField()}
 for(const [k,v] of Object.entries({grit:'rock',crags:'stone',sand:'gravel',face:'cliff',faceN:'cliffN',gravelN:'gravelN',rockN:'rockN'}))U[k]={value:acquire(v)}
 if([3,10].includes(b.T))for(const k of ['snow','snowN'])U[k]={value:acquire(k)}
 const VS='varying float shade;\n'+basicVS.replace('void main(){','void main(){shade=1.;')
 mesh(groundScene,g,U,soilFS,{vertexShader:VS,defines:{BODY:b.T}})
 const rockVS=VS.replace('modelMatrix*vec4(position,1.)','modelMatrix*instanceMatrix*vec4(position,1.)')
 .replace('mat3(modelMatrix)*normal','transpose(inverse(mat3(instanceMatrix)))*normal')
 .replace('shade=1.;','shade=.4+.65*fract(71.33*instanceMatrix[3].x);')
 site.rockMat=new THREE.ShaderMaterial({vertexShader:rockVS,fragmentShader:soilFS,uniforms:U,defines:{BODY:b.T,STONE:1}})
}
function addBoulders(b,rnd,height){
 const earth=b.T===3,mars=b.T===5,venus=b.T===2,ice=b.T===10
 const tmp=new THREE.Object3D()
 const clusters=Array.from({length:68},()=>{const a=rnd()*6.283,r=3+50*rnd()**1.5;return [Math.sin(a)*r,Math.cos(a)*r]})
 for(let kind=0;kind<9;kind++){
  const small=kind>3
  const geo=new THREE.IcosahedronGeometry(1,small?0:2),v=geo.attributes.position
  const jag=kind*1.73
  for(let n=0;n<v.count;n++){
   let x=v.getX(n),y=v.getY(n),z=v.getZ(n)
   const l=1+.115*Math.sin(4*x+1.9*y+jag)*Math.cos(6*z-jag)+.074*Math.sin(6*y-8*x+3*z+jag)
   const k=venus||ice?.66:.89
   const sq=q=>Math.sign(q)*Math.pow(Math.abs(q),k)
   v.setXYZ(n,sq(x)*l+z*.12,sq(y)*l+.15*x,sq(z)*l)
  }
  const count=small?890:145
  const mesh=new THREE.InstancedMesh(geo,site.rockMat,count)
  for(let i=0;i<count;i++){
   let r=1.5+Math.pow(rnd(),1.88)*97,a=TAU*rnd(),x=Math.cos(a)*r,z=Math.sin(a)*r
   if(i<count*.62){
    const c=clusters[Math.floor(rnd()*clusters.length)],spread=small?3:1.65
    x=c[0]+(rnd()-.5)*spread;z=c[1]+(rnd()-.5)*spread;r=Math.hypot(x,z)
   }
   const s=(small?.013+rnd()**3*.106:.089+rnd()**3*Math.min(1.56,.17+r*.043))*(venus?1.57:earth?.58:ice?.72:1)
   const sy=s*(venus?.17+rnd()*.16:ice?.34+rnd()*.87:.29+rnd()*.43)
   const h=height(x,z)
   tmp.rotation.set((rnd()-.5)*.32,TAU*rnd(),(rnd()-.5)*.27)
   tmp.position.set(x,h+sy*(.09-rnd()*.44),z)
   tmp.scale.set(s,sy,s*(.45+rnd()*.55));tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix)
  }
  groundScene.add(mesh)
 }
}



/* ---------- state ---------- */
const SPD=[[0,'Зогссон'],[1,'Бодит хурд'],[60,'1 сек = 1 минут'],[3600,'1 сек = 1 цаг'],[86400,'1 сек = 1 өдөр'],[604800,'1 сек = 7 хоног'],[2629800,'1 сек = 1 сар'],[31557600,'1 сек = 1 жил']];
let spdI=2,paused=false,simMs=Date.now(),showO=true,showL=true;
const cam={pv:[0,0,0],dist:1,yaw:.6,pitch:.25,focus:null,pos:[0,0,0]};
let anim=null,sel=null;


function fmtKm(d){if(d<1)return Math.round(d*1000)+' м';if(d<1e4)return Math.round(d).toLocaleString('en').replace(/,/g,' ')+' км';if(d<1e6)return (d/1e3).toFixed(d<1e5?1:0)+' мянган км';if(d<1e9)return (d/1e6).toFixed(d<1e8?2:1)+' сая км';return (d/1e9).toFixed(2)+' тэрбум км'}
function fmtLight(d){const s=d/C_KMS;if(s<60)return s.toFixed(s<10?2:1)+' сек';if(s<3600)return Math.floor(s/60)+' мин '+Math.round(s%60)+' сек';return Math.floor(s/3600)+' ц '+Math.round(s/60%60)+' мин'}
const pad=n=>String(n).padStart(2,'0');

const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],len=a=>Math.hypot(a[0],a[1],a[2]);
function dirOf(y,p){return[Math.cos(p)*Math.sin(y),Math.sin(p),Math.cos(p)*Math.cos(y)]}
function minDist(b){return b.R*(b.id==='sun'?1.12:b.id==='earth'?1.045:1.04)}
function nearest(p){let best=1e30,bb=null;for(const b of B){const d=len(sub(p,b.p))-b.R;if(d<best){best=d;bb=b}}return[best,bb]}
function detach(clr){if(clr&&sel)queueMicrotask(()=>setSel(null));if(!cam.focus)return;const[nd]=nearest(cam.pos);const d=Math.max(1,Math.min(cam.dist,nd*.25));const dir=dirOf(cam.yaw,cam.pitch);
  cam.pv=[cam.pos[0]-dir[0]*d,cam.pos[1]-dir[1]*d,cam.pos[2]-dir[2]*d];cam.dist=d;cam.focus=null;anim=null}
function refocus(b){const d=sub(cam.pos,b.p),l=len(d),ty=Math.atan2(d[0],d[2]),tp=Math.asin(Math.max(-1,Math.min(1,d[1]/l)));
  anim={b,look:1,from:cam.pv.slice(),d0:cam.dist,d1:Math.max(minDist(b),l),mid:Math.max(cam.dist,l),y0:cam.yaw,dy:((ty-cam.yaw)%TAU+TAU*1.5)%TAU-Math.PI,p0:cam.pitch,tp,t:0,dur:.55}}


// surface.js
const landCam=new THREE.PerspectiveCamera(64,1,.04,9500), groundScene=new THREE.Scene()
let groundYaw=0,groundPitch=0,site=null
function freeLand(){
 site?.clouds?.dispose()
 site?.maps?.forEach(rt=>rt.dispose())
 site?.caster?.dispose()
 groundScene.traverse(o=>{
  if(o.isInstancedMesh)o.dispose()
  o.geometry?.dispose()
  o.material?.dispose()
 })
 groundScene.clear();site=null
}




// terrain.js
function stoneSite(b,U){
 const mars=b.T===5,venus=b.T===2,ice=b.T===10,moon=b.T===4
 const seed=(b.T||1)*153
 const rnd=randomizer(seed)
 const table=Float32Array.from({length:65536},()=>rnd()*2-1)
 function noise(x,y){
  let u=Math.floor(x),v=Math.floor(y),a=ease(x-u),d=ease(y-v)
  let p=(u+256*v)&65535
  return ((1-a)*table[p]+a*table[(p+1)&65535])*(1-d)+((1-a)*table[(p+256)&65535]+a*table[(p+257)&65535])*d
 }
 const mercury=b.T===1
 const holes=Array.from({length:16},(_,i)=>{
  const a=rnd()*TAU,r=5+rnd()*96
  return [r*Math.sin(a),r*Math.cos(a),.4+rnd()**2*Math.min(13,r*.28)]
 })
 function height(x,z){
  let r=Math.hypot(x,z)
  let rough=noise(x*1.44,z*1.44)*.033*(1.-ease(clamp((r-7)/13)))+
   noise(x*.39,z*.39)*.12*(1.-ease(clamp((r-22)/51)))+
   noise(x*.094,z*.094)*.43*(1.-ease(clamp((r-110)/155)))
  const warp=noise(x*.016,z*.016)*8+noise(x*.072,z*.072)*1.2+rough
  let h=rough+noise(x*.021,z*.021)*1.29+noise(x*.052,z*.052)*.49
  const a=x*.0038,y=z*.0038
  const ridge=(u,v)=>1-Math.abs(noise(u,v))
  const mountain=ridge(a,y)+.53*ridge(a*2.06+5.,y*2.06)+.24*noise(a*4.17,y*4.17)+.14*noise(a*8.5,y*8.5)+.061*noise(a*17.,y*17.)+.031*noise(a*35.,y*35.)
  let far=ease(clamp((r-96)/365)),f=.7
  if(mars){
   // Large fractures displace the escarpments. Smaller gullies cut into
   // their faces and die out before the debris fans reach the valley floor.
   const bend=10*noise((x+.41*z)*.023,(z-.41*x)*.023)+4*noise(x*.087,z*.079)
   const gully=1-Math.abs(noise((x-.64*z)*.052,(z+.64*x)*.052))
   function mesa(cx,cz,r,h){
    const dx=(x-cx)*.87,dz=z-cz
    const d=(Math.pow(Math.abs(dx)**2.7+Math.abs(dz)**2.7,1/2.7)+warp*.85+rough*.72+bend*.76+gully*gully*3.7)/r
    const foot=ease(clamp((1.68-d)*1.38))
    const ledge=ease(clamp((1.035-d)*4.3))
    const cap=ease(clamp((.812-d+.04*noise(x*.035,z*.035))*12))
    return (.31*foot+.55*ledge+.14*cap)*h+cap*(.14*bend+1.1*noise(x*.036,z*.036))
   }
   h=h*.51+mesa(65,-183,57,40)+mesa(-85,-226,69,30)+mesa(139,-155,43,21)+mesa(-100,81,55,26)+mesa(176,100,69,41)
   h+=Math.sin(z*4.9+x*.57+warp*.32)*.024
   f=.52
  }else if(moon||mercury){
   function pit(cx,cz,rad){
    const d=Math.hypot(x-cx,z-cz)/rad
    return d>=1.7?0:(Math.min(0,d*d-1)*.185+.048*Math.exp(-((d-1)**2)*42))*rad
   }
   h*=.57
   h+=noise(x*.15+.078*z,z*.15-.078*x)*.094
   if(moon)h+=pit(10,-26,19)+pit(-36,-65,13)+pit(64,41,40)+pit(-15,7,8)
   else h+=pit(-14,-56,49)+pit(33,-20,8)+pit(3,21,12)+pit(-40,90,26)
   if(r<130)for(const [a,c,s] of holes)h+=pit(a,c,s)
   f=moon?.49:.85
  }else if(venus){
   const u=x-60,v=z+270
   const t=Math.hypot(u,v)+warp
   // Branching lava flows point down the flanks of the volcanic shield.
   const channel=noise((u+warp)*.047,(v+warp)*.023)
   const tongue=1-Math.abs(noise(.082*u+channel*.6+v*.015,.014*v))
   const lava=channel*3.8+2.6*tongue*tongue+2.7*noise(x*.023,z*.033)
   h=h*.54+Math.max(0,69-Math.pow(Math.max(0,t),.92)*.55)-Math.max(0,10-.5*t)+lava*ease(clamp((212-t)/69))
   f=.39
  }else if(ice){
   h=h*.22+.8*noise(x*.012,z*.012)+Math.abs(noise(x*.13,z*.13))*.13
   f=.94
  }
  const peaks=Math.max(0,mountain-.34)**1.48*86
  return h+far*f*(peaks+19*noise(x*.001,z*.001)+12)
 }
 const volcanic=venus||mars
 const N=volcanic?562:mercury||moon?492:396,g=new THREE.PlaneGeometry(2,2,N,N),p=g.attributes.position
 const space=f=>volcanic?f*(24+530*Math.abs(f)**3+814*Math.abs(f)**27):f*(23+f*f*165+Math.pow(f,6)*1180)
 for(let i=0;i<p.count;i++){
  const x=space(p.getX(i)),z=-space(p.getY(i))
  p.setXYZ(i,x,height(x,z),z)
 }
 g.computeVertexNormals()
 // Locate the camera and rock bases on the rendered triangle, including steep crater rims.
 const axis=Array.from({length:N+1},(_,i)=>p.getX(i))
 function cell(v){
  let lo=0,hi=N
  while(hi-lo>1){let mid=(hi+lo)>>1;if(axis[mid]>v)hi=mid;else lo=mid}
  return [lo,clamp((v-axis[lo])/(axis[lo+1]-axis[lo]))]
 }
 site.height=(x,z)=>{
  const [u,s]=cell(x),[v,t]=cell(z),i=u+v*(N+1)
  const a=p.getY(i),b=p.getY(i+1),c=p.getY(i+N+1),d=p.getY(i+N+2)
  return s+t<=1?a+(b-a)*s+(c-a)*t:d+(c-d)*(1-s)+(b-d)*(1-t)
 }
 U.lightDir.value.set(...(moon?[-.86,.43,.18]:mercury?[.44,.33,-.81]:ice?[-.99,.55,-.2]:mars?[.92,.58,-.31]:[.51,.74,-.44])).normalize()
 if(mercury||moon)U.haze.value=.00009
 if(mars)U.haze.value=.0039
 if(ice)U.haze.value=.00165
 materials(U,b,g);addBoulders(b,rnd,site.height)
 terrainLights(U)
}
const skyFS=`
 #if BODY==5 && PHOTO==0
  ${dustGLSL}
 #endif
 varying vec3 vD;
 uniform sampler2D imageP,spaceMap,earthMap,weather;
 uniform vec3 fog,zenith,lightDir;
 uniform float solar;
 void main(){
  vec3 d=normalize(vD);
  vec2 uv=vec2(atan(d.x,-d.z)*.159154943+.5,.5+asin(d.y)*.318309886);
  #if PHOTO==1 && BODY==5
   float y=asin(d.y)*.509+.924;
   vec3 c=texture2D(imageP,vec2(uv.x-.17,clamp(y,.042,.983))).rgb;
   c=mix(c,vec3(.64,.405,.253),smoothstep(.976,1.09,y)*.83);
   c=mix(c,vec3(.39,.18,.11),1.-smoothstep(.013,.045,y));
   c=pow(c,vec3(.79));
  #elif BODY==3
   // Look over the near shore at Crestasee. Wrap longitude derivatives at the seam.
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=round(dx.x);dy.x-=round(dy.x);
   vec3 c=textureGrad(imageP,vec2(uv.x-.049,uv.y),dx,dy).rgb;
  #else
   float r=distance(d,lightDir);
   vec3 c=mix(fog,zenith,pow(max(d.y,0.),.47));
   #if BODY==4 || BODY==1 || BODY==10
    c=texture2D(spaceMap,uv).rgb*.42+zenith+fog*exp(-max(0.,d.y)*10.);
    #if BODY==4 || BODY==10
     vec2 p=(d.xy-vec2(.21,.203))/.021;
     #if BODY==10
      p=(d.xy-vec2(.145,.37))/.031;
     #endif
     if(length(p)<1.&&d.z<0.){
      vec3 n=vec3(p,sqrt(1.-dot(p,p)));
      vec2 t=vec2(.6+atan(n.x,n.z)*.159,.5+asin(n.y)*.318);
      vec3 a=texture2D(earthMap,t).rgb;
      #if BODY==4
       a=mix(a,vec3(1.),texture2D(weather,t).r)+vec3(.036,.13,.25);
       a+=vec3(.22,.54,.98)*pow(1.-n.z,2.);
      #else
       a=mix(a,vec3(.45,.22,.14),smoothstep(.46,.89,n.y));
      #endif
      c=a*(.09+max(0.,dot(n,normalize(vec3(-.56,.33,.56)))));
     }
    #endif
   #else
    vec2 air=d.xz*.26/(.34+max(d.y,0.));
    float a=texture2D(weather,vec2(.68,.51)+air*vec2(.5,.43)).r;
    c+=a*.09*smoothstep(.0,.27,d.y);
   #endif
   #if BODY==5
    c=mix(c,vec3(.68,.74,.8),.74*exp(-r*5.));
   #endif
   #if BODY==2
    c+=vec3(1.,.73,.43)*(.38*exp(-r*2.)+.054*exp(-r*13.));
   #else
    c+=vec3(1.,.88,.67)*(1.44*(1.-smoothstep(solar,solar+.0015,r))+.6*exp(-r*30.)+.12*exp(-r*4.));
   #endif
  #endif
  #if BODY==5 && PHOTO==0
   c=dustFront(c,cameraPosition,d,520.);
  #endif
  gl_FragColor=vec4(c,1.);
 }`




// atmospheres.js
// Periodic, world-space cloud field. Its mip pyramid removes detail below a march step.
let stormTex
function stormField(){
 if(stormTex)return stormTex
 const n=128,sz=n*n*n,values=new Float32Array(sz),rand=randomizer(193)
 for(let level=0;level<4;level++){
  const m=8<<level,a=Float32Array.from({length:m*m*m},rand),s=m-1
  const weight=[.52,.28,.14,.06][level]
  const lut=Array.from({length:n},(_,i)=>[Math.floor(i*m/n),ease(i*m/n%1)])
  let k=0
  for(let z=0;z<n;z++){
   const [iz,c]=lut[z],dz=iz*m*m,ez=((iz+1)&s)*m*m
   for(let y=0;y<n;y++){
    const [iy,b]=lut[y],dy=iy*m,ey=((iy+1)&s)*m
    for(let x=0;x<n;x++){
     const ix=lut[x][0],jx=(ix+1)&s,t=lut[x][1]
     const d=(1-b)*(a[dz+dy+ix]*(1-t)+a[dz+dy+jx]*t)+b*(a[dz+ey+ix]*(1-t)+a[dz+ey+jx]*t)
     const e=(1-b)*(a[ez+dy+ix]*(1-t)+a[ez+dy+jx]*t)+b*(a[ez+ey+ix]*(1-t)+a[ez+ey+jx]*t)
     values[k++]+=weight*(d+(e-d)*c)
    }
   }
  }
 }
 const t=stormTex=new THREE.Data3DTexture(Uint8Array.from(values,v=>Math.round(v*255)),n,n,n)
 t.format=THREE.RedFormat;t.type=THREE.UnsignedByteType;t.generateMipmaps=true
 t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipMapLinearFilter;t.needsUpdate=true
 return t
}
const gasVS=`varying vec3 vD;
 varying vec2 vUV;
 void main(){
  vUV=position.xy*.5+.5;
  vec2 slope=position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  vD=vec3(slope,-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,0.,1.);
 }`
const gasCommon=`
 precision highp sampler3D;
 varying vec3 vD;
 uniform float time;
 uniform float squall,charge;
 uniform vec3 discharge;
 uniform sampler3D storm;
 uniform vec3 lightDir;
 float n3(vec3 p,float lod){return textureLod(storm,p,lod).r;}
 #if BODY==6
 const vec2 wind=vec2(0.);
 const vec3 haze=vec3(.906,.605,.403), top=vec3(.16,.076,.078),lit=vec3(1.,.884,.694);
 #elif BODY==7
 const vec2 wind=vec2(.169,.003);
 const vec3 haze=vec3(1.,.765,.459), top=vec3(.065,.063,.106),lit=vec3(1.,.918,.723);
 #elif BODY==8
 const vec2 wind=vec2(-.205,.016);
 const vec3 haze=vec3(.608,.896,.869),top=vec3(.018,.19,.248),lit=vec3(.827,1.,.978);
 #else
 const vec2 wind=vec2(.236,-.018);
 const vec3 haze=vec3(.214,.443,.78),top=vec3(.004,.012,.063),lit=vec3(.847,.938,1.);
 #endif
`
const cloudFS=gasCommon+`
 // Each profile maps a world point to a noise coordinate and a structural
 // feature (radius, belt or jet). Shadow rays use the same mapping as the eye.
 #if BODY==6
 vec4 fieldCoord(vec3 p){
  // Offset oval vortex. The red core and its collar turn in place.
  vec2 x=(p.xz-vec2(.48,-6.55))/vec2(4.32,3.16);
  float r=length(x);
  float phi=5.8*exp(-1.12*r)-.012*time;
  vec2 w=mat2(cos(phi),sin(phi),-sin(phi),cos(phi))*x;
  vec2 belt=vec2(p.x,p.z+.34*sin(.78*p.x+.17*p.z));
  vec2 f=mix(w*vec2(3.1,4.8),belt+vec2(0.,6.55),smoothstep(1.5,3.8,r));
  float collar=r+.13*w.y+.039*sin(7.*w.x+3.*w.y);
  return vec4(vec3(f.x*.043,p.y*.085,f.y*.076)+vec3(.17,.52,.69),collar);
 }
 #elif BODY==7
 vec4 fieldCoord(vec3 p){
  // Broad parallel bands with a slight meander along the jets.
  float z=p.z-.16*p.x+.34*sin(.64*p.x+.28*p.z)+.17*sin(.83*p.z);
  float belt=.67*sin(z*1.36)+.33*sin(z*2.13+.49);
  return vec4(vec3(.019*p.x,.082*p.y,.068*z)+vec3(.67,.22,.49),belt);
 }
 #elif BODY==8
 vec4 fieldCoord(vec3 p){
  // Long, nearly level streaks seen through a deep layer of diffuse haze.
  float z=p.z+.31*p.x+.37*sin(.46*p.x+.16*p.z);
  return vec4(vec3(p.x*.012,p.y*.06,z*.092)+vec3(.27,.73,.143),sin(z*.92+.37*sin(z)));
 }
 #else
 vec4 fieldCoord(vec3 p){
  // A deep deck punctuated by fast, oblique, ice-bright cloud tops.
  float z=p.z+.42*p.x+.88*sin(.46*p.x+.43*p.z)+.33*sin(.88*p.z);
  float jet=sin(z*1.12+.62*sin(p.x*.52))+.44*cos(z*1.87+.25*p.x);
  return vec4(vec3(.035*p.x,.078*p.y,.071*z)+vec3(.63,.36,.79),jet);
 }
 #endif
 float vapor(vec4 field,float height,float lod,float resolved){
  vec3 u=field.xyz;
  float coarse=n3(u,lod)-.5;
  float fine=n3(u*3.29+vec3(.12+time*.002,.14+time*.0012,.23)+coarse*.077,lod+1.74)-.5;
  #if BODY==6
   float r=field.w+.18*coarse+.082*fine;
   float rim=1.-smoothstep(.045,.34,abs(r-.98));
   float air=.55*rim+resolved*.112*sin(13.*r+3.*fine)+coarse*2.45+fine*1.53;
   air*=1.-.37*(1.-smoothstep(.3,.8,r));
  #elif BODY==7
   float air=.34*field.w*resolved+coarse*2.45+fine*1.55;
  #elif BODY==8
   float plume=smoothstep(.025,.213,coarse+.53*fine);
   float air=-.35+.107*field.w*resolved+coarse*.97+fine*.53+.30*plume;
  #else
   float crest=smoothstep(.24,1.19,field.w+1.32*coarse);
   float air=-.46+1.03*mix(.19,crest,resolved)+coarse*2.42+fine*1.28;
  #endif
  return air*(1.+.28*squall)-height+.14*squall;
 }
 void main(){
  vec3 d=normalize(vD),L=lightDir;
  float mu=max(dot(d,L),0.);
  // Advect the entire volume, including the shadow samples, in world space.
  // The camera controls only the origin and direction of a ray.
  vec3 eye=cameraPosition;
  eye.xz-=wind*time;
  // Intersect the cloud slab, including nearly horizontal views from inside.
  float dy=(d.y<0.?-1.:1.)*max(abs(d.y),.00001);
  vec2 bounds=(vec2(-1.72,1.84)-eye.y)/dy;
  float enter=max(0.,min(bounds.x,bounds.y));
  float end=min(28.,max(bounds.x,bounds.y));
  float pixel=max(length(dFdx(d)),length(dFdy(d)));
  vec3 acc=vec3(0.);
  float T=1.,front=0.;
  if(enter<end && d.y<.22){
   float t=enter;
   for(int i=0;i<153;i++){
    if(t>=end||T<.006)break;
    float farStep=max(0.,t-12.);
    float stride=.077+.0035*t+.00030*t*t+.005*farStep*farStep;
    // Fade narrow features before they become smaller than a ray step.
    float resolved=1.-smoothstep(.125,.264,stride);
    float size=min(stride,end-t);
    float dist=t+size*.5;
    t+=size;
    vec3 p=eye+dist*d;
    vec4 feat=fieldCoord(p);
    vec3 u=feat.xyz;
    // A vortex stretches the texture differently from a straight wind band.
    // Measure one full step even where the slab clips the last interval.
    float span=length(fieldCoord(p+d*stride).xyz-u)*128.;
    float lod=clamp(log2(max(span*.94,pixel*dist*11.))+.54*(1.-resolved),-1.4,3.55);
    float a=vapor(feat,p.y,lod,resolved);
    if(a<-.565)continue;
    float fiber=n3(u*6.34+vec3(.36,.73,.12)+a*.036,lod+2.61)-.5;
    float wisp=n3(u*17.4+vec3(.11,.09,.46)+fiber*.12,lod+3.85)-.5;
    float rho=smoothstep(-.05,.78,a+fiber*.74+wisp*.27)*(1.-smoothstep(1.29,1.84,p.y));
    if(rho<=0.)continue;
    float light1=max(0.,vapor(fieldCoord(p+L*.28),p.y+L.y*.28,lod+.17,resolved));
    float light2=max(0.,vapor(fieldCoord(p+L*.81),p.y+L.y*.81,lod+.65,resolved));
    float light3=max(0.,vapor(fieldCoord(p+L*1.88),p.y+L.y*1.88,lod+1.19,resolved));
    float sun=exp(-2.3*light1-1.42*light2-.69*light3);
    float ambient=smoothstep(-1.25,1.1,p.y);
    #if BODY==6
     float r=feat.w+fiber*.048+.09*(n3(u,lod)-.5);
     float swirl=.5+.5*resolved*sin(17.*r+2.9*fiber+1.9*u.z);
     vec3 oxide=mix(vec3(.599,.16,.088),vec3(.965,.494,.26),.49*swirl+.43*ambient);
     float band=resolved*sin(.78*p.z+.29*sin(p.x*.76)+.58*fiber);
     vec3 outer=mix(vec3(.727,.338,.147),lit,smoothstep(-.68,.51,band+.74*p.y));
     vec3 tint=mix(oxide,outer,smoothstep(.79,1.18,r));
     tint=mix(tint,lit,.77*(1.-smoothstep(.056,.205,abs(r-1.02))));
     vec3 col=tint*(.27+.24*ambient+.59*sun)+vec3(.067,.026,.019);
     col*=mix(vec3(1.),vec3(.93,.83,.79),squall);
     col=mix(col,haze,1.-exp(-dist*.019));
    #elif BODY==7
     vec3 gold=mix(vec3(.66,.347,.132),lit,smoothstep(-.61,.99,feat.w*.49*resolved+p.y));
     vec3 col=gold*(.38+.16*ambient+.54*sun+.17*pow(mu,5.))+.069*vec3(.78,.52,.48);
     col*=mix(vec3(1.),vec3(.79,.72,.66),squall);
     col=mix(col,haze,1.-exp(-dist*.052));
    #elif BODY==8
     vec3 col=mix(vec3(.061,.375,.435),lit,smoothstep(-.88,.45,p.y+.16*feat.w*resolved));
     col*=.68+.15*sun+.13*ambient;
     col=mix(col,haze,1.-exp(-dist*.085));
    #else
     float crest=smoothstep(.08,.91,p.y+.19*feat.w*resolved+.31*fiber);
     vec3 col=mix(vec3(.028,.102,.304),vec3(.128,.374,.805),ambient);
     col=mix(col,lit,crest);
     col*=.29+.23*ambient+.55*sun;
     col*=mix(1.,.74+.21*crest,squall);
     col=mix(col,haze,1.-exp(-dist*.029));
    #endif
    col*=1.+.68*fiber+.37*wisp;
    col=mix(col,haze*(1.-.13*squall),smoothstep(10.,24.,dist));
    #if BODY==6 || BODY==7
     if(charge>.001){
      vec3 rel=cameraPosition+dist*d-discharge;
      float radius2=dot(rel,rel);
      float glow=2.9*exp(-radius2*1.72)+.84*exp(-radius2*.177)+.17*exp(-radius2*.038);
      col+=vec3(.63,.81,1.)*charge*glow*(.86+fiber);
     }
    #endif
    float alpha=1.-exp(-rho*size*3.65);
    // Depth of the illuminated cloud front, weighted toward the first scatter.
    front+=dist*T*T*alpha*(2.-alpha);
    acc+=T*alpha*col;T*=1.-alpha;
   }
  }
  // Resolve wispy surface texture in the drifting cloud frame, once per ray.
  // A continuous depth prevents the detail from snapping between march slices.
  vec3 hit=eye+d*(front/max(1.-T*T,.0001));
  #if BODY==6
   vec3 q=hit*vec3(.284,.32,.305);
  #elif BODY==8
   vec3 q=vec3(hit.x*.1,hit.y*.2,(hit.z+.31*hit.x)*.36);
  #else
   vec3 q=hit*vec3(.26,.31,.28);
  #endif
  float slope=max(length(dFdx(q)),length(dFdy(q)));
  // Alpha stores transmittance. Empty rays need no detail lookups.
  if(T==1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  float roughness=clamp(log2(max(.001,116.*slope)),0.,5.);
  float curl=n3(q*.47,roughness-.5)-.5;
  float ridge=n3(q+curl*.114,roughness+.41)-.5;
  float mist=n3(q*2.55+ridge*.104,roughness+1.44)-.5;
  float visibility=smoothstep(.08,.84,1.-T)*(1.-smoothstep(8.,19.,length(hit-eye)));
  visibility*=1.-smoothstep(.9,3.8,roughness);
  #if BODY==6
   acc*=1.+visibility*(.43*ridge+.21*mist+.19*curl);
  #elif BODY==8
   acc*=1.+visibility*(.32*ridge+.16*mist+.18*curl);
  #else
   acc*=1.+visibility*(.4*ridge+.22*mist+.22*curl);
  #endif
  gl_FragColor=vec4(acc,T);
 }`
const gasFS=gasCommon+`
 varying vec2 vUV;
 uniform sampler2D cloudLayer;
 uniform vec4 cloudUV;
 float lane(float r,float lo,float hi,float aa){
  return smoothstep(lo-aa,lo+aa,r)*(1.-smoothstep(hi-aa,hi+aa,r));
 }
 vec3 ringsInSky(vec3 d,vec3 sky){
  // A ray from the local vertical at a southern latitude meets the equatorial plane.
  vec3 axis=vec3(.236,-.618,-.7499);
  float cosRay=dot(axis,d);
  float t=.618/max(.05,cosRay);
  float r=length(vec3(0.,1.,0.)+t*d);
  float aa=max(fwidth(r)*.68,.0006);
  float C=lane(r,1.28,1.576,aa),B=lane(r,1.58,2.018,aa),A=lane(r,2.099,2.348,aa);
  float dust=lane(r,2.402,2.409,aa);
  float band=.86+.065*cos(64.*r+sin(35.*r))+.043*cos(157.*r)*exp(-aa*82.)+.052*sin(510.*r)*exp(-aa*244.);
  float gaps=lane(r,2.287,2.298,aa)+.52*lane(r,1.905,1.913,aa)+.27*lane(r,1.667,1.675,aa);
  float optical=(.19*C+.96*B+.63*A+.25*dust+.07*lane(r,1.34,2.35,aa))*band*(1.-gaps);
  vec3 dustColor=mix(vec3(.98,.808,.603),vec3(.89,.817,.723),smoothstep(1.63,2.31,r));
  return mix(sky,dustColor,optical*smoothstep(.005,.29,d.y)*smoothstep(.02,.12,cosRay));
 }
 void main(){
  vec3 d=normalize(vD),L=lightDir;
  float ray=length(d-L),mu=max(dot(d,L),0.);
  float up=max(d.y,0.);
  // The upper clouds have their own velocities, independent of the view.
  vec3 sky=mix(haze,top,1.-exp(-3.9*up));
  vec3 upper=d*vec3(.28,.83,.32)+vec3(-wind.x*time*.015,.45,.76);
  float veil=n3(upper,.4)-.5;
  float streak=n3(upper*vec3(2.9,3.7,2.2)+veil*.113,.65)-.5;
  float disc=1.-smoothstep(.005,.009,ray);
  #if BODY==6
   sky*=1.+(.67*veil+.49*streak)*smoothstep(.01,.22,up);
   sky*=mix(vec3(1.),vec3(.73,.66,.65),squall);
   sky+=lit*(.32*pow(mu,12.)+.69*exp(-ray*17.)+disc);
  #elif BODY==7
   sky+=lit*(.25*veil+.14*streak)*smoothstep(.02,.3,up);
   sky*=mix(vec3(1.),vec3(.79,.7,.63),squall);
   sky=ringsInSky(d,sky);
   sky+=vec3(1.,.682,.349)*(.34*pow(mu,12.)+.43*exp(-ray*9.))+lit*(.85*exp(-ray*49.)+disc);
  #elif BODY==8
   sky=mix(haze,top,1.-exp(-4.08*up));
   float frost=n3(d*vec3(.18,2.3,.4)+vec3(.013*time,veil*.15,.12),.81);
   // An inclined sheet of thin overhead haze at a fixed height.
   vec2 h=cameraPosition.xz+d.xz*((7.-cameraPosition.y)/max(up,.04));
   h.x+=.48*time;
   vec3 hv=vec3(h.x*.003,.41,(h.y+.35*h.x+.82*sin(h.x*.17))*.031);
   float hlod=clamp(log2(max(.001,128.*max(length(dFdx(hv)),length(dFdy(hv))))),0.,4.);
   float plumes=n3(hv,hlod);
   float wisps=n3(hv*3.1+plumes*.108,hlod+1.6);
   sky=mix(sky,lit,.56*smoothstep(.46,.73,plumes*.61+wisps*.39)*smoothstep(.08,.24,up));
   sky+=lit*(.18*streak+.31*(frost-.48))*smoothstep(.02,.26,up);
   sky+=lit*(.23*pow(mu,5.)+.32*exp(-ray*17.)+.68*disc);
  #else
   sky=mix(haze,top,1.-exp(-6.8*up));
   float trail=n3(d*vec3(.28,2.6,.63)+vec3(-time*.022,veil*.19,.82),.64);
   sky+=lit*(.22*smoothstep(.45,.8,trail+.21*streak)*smoothstep(.03,.24,up));
   sky+=lit*(.1*pow(mu,12.)+.34*exp(-ray*19.)+disc);
  #endif
  vec3 base=mix(haze*(1.-.13*squall),sky,smoothstep(-.11,.085,d.y));
  vec2 uv=clamp(vUV*cloudUV.xy,cloudUV.zw,cloudUV.xy-cloudUV.zw);
  vec4 cloud=texture2D(cloudLayer,uv);
  vec3 c=cloud.rgb+cloud.a*base;
  c=mix(c,sky,smoothstep(.012,.205,d.y));
  c+=.086*lit*exp(-abs(d.y)*22.)*(.34+.66*mu);
  gl_FragColor=vec4(c,1.);
 }`

// March only the clouds at a variable pixel budget. The horizon, sunlight
// and Saturn's thin ring gaps always use the full display resolution.
function makeCloudPass(sky,U,body){
 const target=new THREE.WebGLRenderTarget(1,1,{
  depthBuffer:false,stencilBuffer:false,generateMipmaps:false,
  minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter
 })
 const pass=new THREE.Scene()
 const volume=new THREE.Mesh(sky.geometry,new THREE.ShaderMaterial({
  uniforms:U,vertexShader:gasVS,fragmentShader:cloudFS,
  defines:{BODY:body},depthTest:false,depthWrite:false
 }))
 volume.frustumCulled=false
 pass.add(volume)
 const uv=target.viewport.clone()
 sky.material.uniforms={...U,cloudLayer:{value:target.texture},cloudUV:{value:uv}}
 let width=0,height=0,quality=1,hold=0,scale=1
 let frames=0,seconds=0,fastWindows=0
 let yaw=groundYaw,pitch=groundPitch,fov=landCam.fov
 function draw(dt,moving){
  const w=cv.width,h=cv.height
  if(width!==w||height!==h){
   width=w;height=h
   const cap=mobile()?540000:1500000
   const ratio=Math.min(1,Math.sqrt(cap/Math.max(1,w*h)))
   target.setSize(Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)))
   frames=seconds=fastWindows=0
  }
  // Do not resize the canvas or reallocate the target on a drag. Change
  // just its active viewport and sample inside its half-texel border.
  const turning=yaw!==groundYaw||pitch!==groundPitch||fov!==landCam.fov
  yaw=groundYaw;pitch=groundPitch;fov=landCam.fov
  hold=(turning||moving) ? .18 : Math.max(0,hold-dt)
  // Back off on slow hardware and only raise the resting budget after
  // sustained headroom. Fast drag frames don't predict the cost at rest.
  if(dt>0&&!document.hidden){
   seconds+=dt
   if(++frames===10){
    const avg=seconds/frames
    if(avg>.021){
     quality=Math.max(.32,quality*Math.max(.58,Math.sqrt(.016/avg)))
     fastWindows=0
    }else{
     fastWindows=avg<.018&&hold===0&&scale===quality ? fastWindows+1 : 0
     if(fastWindows>=6){quality=Math.min(1,quality+.075);fastWindows=0}
    }
    seconds=frames=0
   }
  }
  const goal=Math.max(.27,quality*(hold>0 ? .62 : 1))
  scale=Math.min(goal,scale+dt*1.6)
  const renderW=Math.max(1,Math.round(target.width*scale))
  const renderH=Math.max(1,Math.round(target.height*scale))
  target.viewport.set(0,0,renderW,renderH)
  uv.set(renderW/target.width,renderH/target.height,.5/target.width,.5/target.height)
  R3.setRenderTarget(target)
  R3.render(pass,landCam)
  R3.setRenderTarget(null)
 }
 return {draw,dispose(){volume.material.dispose();target.dispose()}}
}

// weather.js
let fieldTex
function randomField(){
 if(!fieldTex){
  const rnd=randomizer(75),a=Uint8Array.from({length:256*256*4},()=>Math.floor(rnd()*256))
  for(let i=0;i<65536;i++)a[4*i+1]=a[4*((i+113+256*41)&65535)]
  fieldTex=new THREE.DataTexture(a,256,256)
  fieldTex.minFilter=fieldTex.magFilter=THREE.LinearFilter
  fieldTex.wrapT=fieldTex.wrapS=THREE.RepeatWrapping;fieldTex.needsUpdate=true
 }
 return fieldTex
}
// A periodic atlas of convective cells, baked once per visit. Its other
// channels provide mip-filtered noise for the flow, filaments and limb.
function photosphereMap(){
 const target=new THREE.WebGLRenderTarget(1536,1536,{
  depthBuffer:false,stencilBuffer:false,generateMipmaps:true,
  minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,
  wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping
 })
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
  uniforms:{field:{value:randomField()},cells:{value:acquire("granules")}},depthTest:false,depthWrite:false,
  vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   uniform sampler2D field,cells;
   // The original DKIST frame includes a white margin and a time stamp.
   // Only the square field of view contributes to the intensity map.
   float luma(vec2 uv){
    vec3 c=texture2D(cells,vec2(.142,.13)+uv*.741).rgb;
    return dot(c,vec3(.11,.74,.15));
   }
   void main(){
    vec2 uv=gl_FragCoord.xy/1536.;
    vec2 q=uv*.91,w=smoothstep(vec2(0.),vec2(.09),q);
    float grain=mix(mix(luma(q+vec2(.91)),luma(q+vec2(0.,.91)),w.x),
                    mix(luma(q+vec2(.91,0.)),luma(q),w.x),w.y);
    gl_FragColor=vec4(grain,texture2D(field,uv).rgb);
   }`
 }))
 const prev=R3.getRenderTarget()
 plane.frustumCulled=false
 R3.setRenderTarget(target)
 R3.render(plane,landCam)
 R3.setRenderTarget(prev)
 plane.geometry.dispose();plane.material.dispose()
 return target
}
const solarRadius=460
const solarFS=`
 varying vec3 vD;
 uniform sampler2D plasma,activeRegion;
 uniform float time;
 const float R=${solarRadius.toFixed(1)};
 vec3 convection(vec2 p){return texture2D(plasma,p/256.).gba-.5;}
 // A second Inouye exposure resolves the fine penumbral strands.
 vec2 spot(vec2 q,vec3 flow,vec3 micro){
  vec2 p=q+.073*flow.xy+.026*micro.yz;
  float a=1.-smoothstep(.54,1.13,length(p)+.115*flow.b);
  vec2 uv=vec2(.51,.495)+clamp(p,vec2(-1.1),vec2(1.1))*.312;
  vec3 rgb=texture2D(activeRegion,uv).rgb;
  float signal=dot(rgb,vec3(.49,.45,.06));
  return vec2(.091+1.13*signal,a);
 }
 vec3 heat(float x){
  vec3 c=mix(vec3(.095,.014,.018),vec3(.72,.116,.014),smoothstep(.0,.50,x));
  c=mix(c,vec3(1.,.49,.052),smoothstep(.39,.79,x));
  return mix(c,vec3(1.,.94,.57),smoothstep(.72,1.10,x));
 }
 void main(){
  vec3 d=normalize(vD);
  vec3 eye=cameraPosition+vec3(0.,R,0.);
  float h=dot(cameraPosition,cameraPosition)+2.*R*cameraPosition.y;
  float b=-dot(d,eye);
  float rim=(sqrt(h)-b)/R;
  float t=time*.19;
  // Elongated, optically thin structures seen edge-on above the limb.
  vec3 color=vec3(.022,.003,.011);
  if(rim>-.056){
   vec2 limb=cameraPosition.xz+sqrt(h)*d.xz;
   vec2 az=limb/max(.01,length(limb));
   vec3 corona=convection(az*6.7+rim*4.+t*.07);
   vec3 haze=convection(az*38.+vec2(rim*22.,-rim*29.)-t*.34);
   vec2 filament=az*(252.+86.*rim)+az.yx*vec2(-1.,1.)*(rim*(58.+140.*haze.r)+corona.r*2.);
   vec3 sp=convection(filament+t*.53);
   vec3 fine=convection(filament*2.81+sp.xy*.62-t*.42);
   float y=max(0.,rim-.005*sp.x-.003*fine.y);
   float stream=max(.0,.52+sp.y+.47*fine.r+.53*corona.x+.92*haze.z);
   color+=vec3(.48,.047,.005)*exp(-7.2*y)*(.83+.6*corona.x+.33*corona.y+.24*haze.g);
   color+=vec3(.56,.145,.008)*exp(-30.*y)*(.78+.18*sp.b+.53*corona.z+.35*haze.b);
   color+=vec3(.62,.233,.028)*stream*exp(-y*(63.-16.*sp.y-25.*haze.x));
  }
  if(rim<.001){
   // The shorter ray/sphere root avoids cancellation at shallow angles.
   float dst=h/max(.1,b+sqrt(max(0.,b*b-h)));
   vec2 p=cameraPosition.xz+d.xz*dst;
   vec3 broad=convection(p*.58+vec2(.21,-.13)*t);
   vec3 flow=convection(p*2.23+1.25*broad.xy+vec2(-.27,.33)*t);
   vec2 q=p+.155*broad.yz+.063*flow.yx;
   vec3 swirls=convection(q*8.4+flow.yz*.74+vec2(.36,.24)*t);
   vec3 grit=convection(q*31.+swirls.xy*1.21-t*.56);
   vec2 st=q+.017*swirls.xy+.006*grit.zy;
   float grain=texture2D(plasma,(5.19*st+.19*flow.zx)/32.).r;
   vec2 turn=mat2(.8,.6,-.6,.8)*st;
   float small=texture2D(plasma,(turn*8.74-.39*swirls.xy+.28*t)/32.).r;
   float age=smoothstep(-.39,.49,flow.b+.31*broad.b);
   float v=.032+mix(grain,small,.074+.37*age)*.929;
   v+=dot(broad,vec3(.18,-.174,.125))+.145*flow.y+.09*swirls.b+.089*grit.r;
   vec3 pores=convection(q*78.+t*.13+swirls.xy*1.8);
   v+=.107*pores.g+.068*pores.b;
   // Pairs of pores and irregular sunspots in the active belts.
   vec2 a=(vec2(q.x,-q.y)-vec2(1.32,5.8))*vec2(.60,.58);
   vec2 a2=(q-vec2(2.91,-4.94))*vec2(1.63,2.13);
   vec2 a3=(q-vec2(-4.69,-7.25))*vec2(1.04,1.12);
   vec2 a4=(q-vec2(-2.01,5.68))*vec2(.55,.81);
   vec2 a5=(q-vec2(8.3,1.36))*vec2(.78,.51);
   // The close pair can overlap. Blend independent contributions there.
   if(dot(a3,a3)<dot(a,a))a=a3;
   if(dot(a4,a4)<dot(a,a))a=a4;
   if(dot(a5,a5)<dot(a,a))a=a5;
   vec2 umbra=spot(a,broad,swirls);
   vec2 satellite=spot(vec2(-a2.y,a2.x),flow,grit);
   v=mix(v,umbra.x+.06*grit.g+.063*pores.b,umbra.y);
   v=mix(v,satellite.x+.073*grit.r+.093*pores.g,satellite.y);
   // Bright plage around the bases of the main loop systems.
   vec2 flux=(p-vec2(1.15,-7.1))*vec2(.63,1.22);
   vec2 flux2=(p-vec2(-3.6,-9.2))*vec2(.81,1.13);
   float glow=exp(-.95*min(dot(flux,flux),dot(flux2,flux2)));
   float oblique=1.-smoothstep(.0,.31,-rim);
   float network=convection(p*.98+flow.rg*.29+swirls.xy*.18).g;
   v+=.36*network*oblique;
   vec3 fire=heat(v+.034);
   fire=mix(fire,vec3(.78,.163,.016),.30*oblique*oblique);
   fire+=vec3(.072,.005,.002)*oblique;
   fire+=vec3(.15,.25,.093)*glow*(1.+.7*flow.r+.43*swirls.x);
   color=mix(fire,color,smoothstep(-.051,.001,rim));
  }
  gl_FragColor=vec4(color,1.);
 }`
function solarArcs(){
 const rnd=randomizer(143),verts=[],tangent=[],params=[],indices=[]
 const height=(x,z)=>-(x*x+z*z)/(2*solarRadius)
 // Each bundle connects two magnetic footpoints on the photosphere.
 // Tilt, shear and the direction of flow are independent for each bundle.
 const bundles=[
  [.27,-10.4,8.81,-13.2,6.09,.128,55],
  [1.15,-7.1,5.76,-11.74,3.62,-.19,32],
  [-11.9,-15.7,-3.6,-9.2,4.13,-.34,34],
  [-12.,-27.,.8,-28.6,4.24,.18,26],
  [13.1,-8.1,17.4,6.8,6.19,.56,40],
  [15.1,10.4,2.3,12.,5.05,-.36,31],
  [3.1,15.5,-9.8,12.6,7.92,.31,42],
  [-11.3,7.5,-12.,-6.2,4.98,.56,34],
  [-18.,2.4,-19.5,-16.8,7.87,-.42,27]
 ]
 function strand(fn,seed,width,n){
  const first=verts.length/3
  let prev=fn(0),p=prev
  for(let i=0;i<=n;i++){
   const u=i/n,next=i===n?p:fn((i+1)/n)
   const o=first+2*i
   for(const side of [-1,1]){
    verts.push(...p)
    tangent.push(next[0]-prev[0],next[1]-prev[1],next[2]-prev[2])
    params.push(side,width,u,seed)
   }
   if(i)indices.push(o-2,o-1,o,o,o-1,o+1)
   prev=p;p=next
  }
 }
 for(const [x0,z0,x1,z1,top,lean,count] of bundles){
  const heading=Math.atan2(z1-z0,x1-x0),ux=Math.cos(heading),uz=Math.sin(heading)
  const drift=rnd()*6.28
  for(let j=0;j<count;j++){
   const layer=rnd(),h=top*(.71+.38*layer+.086*rnd())
   const pitch=lean+.074*(rnd()-.5), twist=rnd()*6.28
   const spread=(rnd()-.5)*top*.22, f=.17*(layer-.42)
   const width=j%6===0?.45+rnd()*.79:.044+rnd()**2*.139
   const seed=rnd()*6.28
   function path(u){
    const theta=u*Math.PI,s=Math.sin(theta)
    const r=.5-(.5+f)*Math.cos(theta)+s*pitch
    const bend=s*(.083*Math.sin(4*theta+drift)+.061*Math.sin(9*theta+twist)+.034*Math.cos(15*theta+seed))
    const off=spread+.24*Math.sin(6*theta+twist)+s*h*.23*Math.sin(2*theta+drift)
    const x=x0+(x1-x0)*r-uz*off+bend
    const z=z0+(z1-z0)*r+ux*off-.66*bend
    const y=height(x,z)+h*s*(1+.031*Math.cos(4*theta+drift)+.017*Math.cos(6*theta+twist))+bend
    return [x,y,z]
   }
   strand(path,seed,width,72)
  }
 }
 // Short jets break up the bright rim between the larger arches.
 for(let j=0;j<940;j++){
  const ang=rnd()*Math.PI*2, r=11+rnd()*19
  const x=Math.cos(ang)*r,z=Math.sin(ang)*r,seed=rnd()*6.28
  const h=.18+rnd()**3*1.45,lean=.29*Math.sin(ang*11.)+.15*Math.sin(seed)
  strand(u=>[x+u*h*lean,height(x,z)+u*h,z+.16*u*Math.cos(seed)],seed,-(.022+.082*rnd()),3)
 }
 const g=new THREE.BufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3))
 g.setAttribute('pathDir',new THREE.Float32BufferAttribute(tangent,3))
 g.setAttribute('props',new THREE.Float32BufferAttribute(params,4))
 g.setIndex(indices)
 const mesh=new THREE.Mesh(g,new THREE.ShaderMaterial({
  uniforms:site.U,transparent:true,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  depthTest:false,depthWrite:false,forceSinglePass:true,
  vertexShader:`
   uniform float time;attribute vec3 pathDir;attribute vec4 props;
   varying vec4 param;varying float altitude;
   void main(){
    vec3 p=position;
    param=props;
    float f=props.z,seed=props.w;
    float wave=sin(f*3.14159);
    if(props.y>0.){
     float t=time*.52;
     p.x+=wave*(.19*sin(p.y*.91+t)+.054*cos(21.*f+seed+t));
     p.y+=wave*(.18*sin(p.x*.57+t*.64)+.095*sin(f*14.+t+seed));
     p.z+=wave*.14*sin(seed+t*.44+f*9.);
    }else{
     p.y+=f*.16*sin(time*1.29+seed);
     p.x+=f*.086*cos(time*.73+seed);
    }
    altitude=p.y+dot(p.xz,p.xz)/${(solarRadius*2).toFixed(1)};
    vec3 axis=cross(pathDir,cameraPosition-p);
    float size=max(abs(props.y),.0039*length(cameraPosition-p));
    p+=axis*inversesqrt(max(dot(axis,axis),1.e-9))*props.x*size;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform sampler2D field;uniform float time;
   varying vec4 param;varying float altitude;
   void main(){
    float edge=param.x,seed=param.w,u=param.z;
    float jet=step(param.y,0.);
    float mist=step(.42,param.y);
    float t=time*(.017+.009*cos(seed));
    float along=u+t*sign(seed-3.14);
    vec2 uv=vec2(along*28.,seed*33.+edge*(.87+mist*3.8));
    float a=texture2D(field,uv/256.).r;
    float b=texture2D(field,(uv*vec2(3.43,2.61)-vec2(13.*t,0.))/256.).g;
    float threads=texture2D(field,(uv*vec2(3.39,5.83)+a*.63)/256.).b;
    float pulse=.66+.34*cos(8.*u+seed+time*.57);
    float emissivity=(.085+1.12*a*a+.61*b*b)*(.31+1.34*threads);
    float radial=exp2(-5.33*edge*edge);
    float intensity=radial*emissivity*pulse*smoothstep(.0,.28,altitude);
    float knot=.54+.46*sin(7.1*u+.48*time+seed*.38);
    vec3 col=mix(vec3(1.,.139,.024),vec3(1.,.76,.206),a*b);
    col*=mix(.53,.055,mist)*(.54+.58*knot);
    col+=vec3(.24,.32,.075)*exp(-1.6*max(0.,altitude))*(1.-.72*mist);
    if(jet>.5)col=vec3(.81,.293,.039)*(1.-u);
    gl_FragColor=vec4(col*intensity,1.);
   }`
 }))
 mesh.renderOrder=5
 groundScene.add(mesh)
}
// Starting views are independent of the free-flight controls.
const cloudViews={
 jupiter:{sun:[-.43,.38],pitch:-.501,height:3.99},
 saturn:{sun:[-.41,.085],pitch:.069,height:1.98},
 uranus:{sun:[.47,.255],pitch:-.103,height:1.49},
 neptune:{sun:[.33,.105],pitch:-.23,height:2.78}
}
function resetLand(){
 freeLand()
 const b=surface,i=b.T||0,view=cloudViews[b.id]
 groundYaw=b===sun&&innerHeight>innerWidth?-.24:0
 groundPitch=panorama?(i===5?-.22:-.05):view?view.pitch:i===0?-.05:i===5||i===10?.09:-.085
 landCam.fov=panorama&&i===5?38:b===sun&&innerHeight>innerWidth?82:mobile()?72:60;landCam.updateProjectionMatrix()
 const [soil,fog,zenith,depth,solar]=[
 [0,0,0,0,0],[0xb4a79b,0x241f1e,0x010001,.00025,.014],[0xb06125,0xffb436,0x773001,.006,.006],[0xdfdfdc,0xdee6ea,0x154075,.002,.005],[0xbdbbb7,0x101422,0x000005,.00027,.005],
 [0xd37744,0xefaf7c,0x58261b,.003,.004],[0xc26e42,0xffd6a1,0x3a1b20,0,0],[0xe1bf80,0xffdd9e,0x291c2a,0,0],[0x76c8cd,0xb7f4f3,0x163356,0,0],[0x4564d0,0x97ccff,0x030b32,0,0],[0xe9d6cb,0x39709c,0x02030b,.00068,.002]
 ][i]
 const rgb=c=>new V((c>>16)/255,((c>>8)&255)/255,(c&255)/255)
 const U={soil:{value:rgb(soil)},fog:{value:rgb(fog)},zenith:{value:rgb(zenith)},haze:{value:depth},solar:{value:solar},
  squall:{value:Number(weatherActive)},airAge:{value:0},charge:{value:0},discharge:{value:new V()},
  time:{value:elapsed},field:{value:randomField()},weather:{value:acquire('clouds')},lightDir:{value:new V(.54,.3,-1).normalize()},
  imageP:{value:i===3||panorama?acquire(b.id+'P'):null},spaceMap:{value:acquire('space')},earthMap:{value:acquire(i===10?'moon':'earth')}}
 const vol=b===sun||giant(b)
 if(i===5&&!panorama)U.dustField={value:stormField()}
 let granulation
 if(b===sun){granulation=photosphereMap();U.plasma={value:granulation.texture};U.activeRegion={value:acquire('sunspot')}}
 if(view){
  U.storm={value:stormField()}
  U.lightDir.value.set(...view.sun,-1).normalize()
 }
 const sky=new THREE.Mesh(view?new THREE.PlaneGeometry(2,2):new THREE.SphereGeometry(4100,72,36),new THREE.ShaderMaterial({
 uniforms:U,vertexShader:view?gasVS:domeVS,fragmentShader:view?gasFS:b===sun?solarFS:skyFS,depthTest:false,depthWrite:false,side:view?THREE.DoubleSide:THREE.BackSide,defines:{BODY:i,PHOTO:panorama?1:0}}))
 sky.renderOrder=-100;groundScene.add(sky)
 site={b,U,sky,height:()=>0,approach:panorama||reduced?0:1}
 if(view){sky.frustumCulled=false;site.clouds=makeCloudPass(sky,U,i)}
 if(!vol&&!panorama)stoneSite(b,U)
 if(i===5&&!panorama){landCam.layers.enable(1);movingSand(U)}
 if(b===sun){site.maps=[granulation];solarArcs()}
 landCam.position.set(0,view?view.height:vol?1.83:1.72+site.height(0,0),0)
}
function renderLand(dt){
 const {b,sky,height,U}=site,p=landCam.position
 airStep(b,U,p)
 const [x,y,z,fast]=motion()
 if(!panorama){
  const speed=giant(b)?(fast?3.2:.82):(fast?10:3.1)
  const step=new V(x,0,z).applyAxisAngle(new V(0,1,0),groundYaw).normalize().multiplyScalar(dt*speed)
  p.add(step)
  const limit=b===sun?7:giant(b)?400:b.T===3?38:92
  p.x=clamp(p.x,-limit,limit);p.z=clamp(p.z,-limit,limit)
  if(giant(b)||b===sun)p.y=clamp(p.y+y*dt,.86,5)
  else p.y=1.72+height(p.x,p.z)
 }else{
  groundYaw-=x*dt
  groundPitch=clamp(groundPitch-z*dt,b.T===5?-.98:-1.48,b.T===5?.05:1.48)
 }
 site.approach=Math.max(0,site.approach-dt*.76)
 if(site.swoop){
  site.swoop=Math.max(0,site.swoop-dt/1.04)
  landCam.fov=site.startFov+ease(site.swoop)*Math.min(24,91-site.startFov)
  landCam.updateProjectionMatrix()
 }
 const a=ease(site.approach),eye=p.y
 site.trackLight?.(p)
 p.y+=a*(b===sun||giant(b)?1.25:6)
 landCam.rotation.set(groundPitch-a*.28,groundYaw,0,'YXZ');sky.position.copy(p)
 site.clouds?.draw(dt,x||y||z||a)
 R3.clear();R3.render(groundScene,landCam);p.y=eye
}



// explorer.js
const notes={
 sun:['Од · G2V','Нарны цөмд устөрөгчийн цөмүүд нэгдэж гели үүсэхэд асар их энерги ялгардаг. Энэ энерги бидэнд гэрэл, дулаан болж хүрнэ.','Нарны нүдэнд харагддаг давхаргыг фотосфер гэдэг. Энд температур ойролцоогоор 5 500 °C хүрнэ. Халуун плазм дээш хөөрч, хөрсөн хэсэг нь доошлох тул гадарга нь мөхлөгт бүтэцтэй харагддаг.','Нарны толбо орчноосоо сэрүүн учраас бараан харагдана. Соронзон орны шугам даган хөөрсөн плазм аварга нум үүсгэдэг.','Фотосфер · Плазмын нум'],
 mercury:['Чулуурхаг гариг','Буд бол Наранд хамгийн ойр гариг. Дэлхий Нарыг нэг тойрох хооронд Буд дөрвөөс олон удаа тойрч амжина.','Дулаан хадгалах өтгөн агаар мандалгүй тул өдрийн тал нь халж, шөнөдөө огцом хөрнө. Нэг газраас нар мандахыг дахин харахын тулд Дэлхийн 176 хоног хүлээх хэрэгтэй.','Туйлуудын ойролцоох зарим гүн тогооны ёроолд нарны гэрэл огт тусдаггүй. Ийм газарт усны мөс хадгалагдах боломжтой.','Солирын тогоо бүхий тал'],
 venus:['Чулуурхаг гариг','Сугарын өтгөн агаар мандал дулааныг барьдаг. Тиймээс Нарнаас хоёр дахь энэ гаригийн гадарга Будынхаас ч халуун.','Нүүрсхүчлийн хийгээр баялаг агаар мандлын хүлэмжийн нөлөөгөөр гадаргын температур 467 °C орчим хүрнэ. Хүхрийн хүчлийн дуслуудаас тогтсон үүл гадаргыг нь халхалдаг.','Сугар тэнхлэгээ ихэнх гаригийн эсрэг чигт маш удаан эргэнэ. Нэг бүтэн эргэх хугацаа нь Нарыг нэг тойрох хугацаанаас урт.','Галт уулын чулуурхаг хөндий'],
 earth:['Чулуурхаг гариг','Дэлхийн гадаргын 71 орчим хувийг далай эзэлдэг. Сансраас харахад манай гариг цэнхэр өнгөтэй байдгийн учир энэ.','Дэлхий бол амьдрал оршдогийг баттай мэдэх цорын ганц гариг. Гадарга дээр нь ус шингэн, хатуу, хийн төлөвт оршиж, далай, эх газар, агаар мандлын хооронд тасралтгүй эргэлдэнэ.','Агаарын ойролцоогоор 78 хувийг азот, 21 хувийг хүчилтөрөгч бүрдүүлдэг. Тэнхлэг нь хазайсан тул Дэлхий Нарыг тойрох явцад хоёр хагас бөмбөрцөгт улирал ээлжилнэ.','Альпийн нуруу · Мөст нуур'],
 moon:['Дэлхийн дагуул','Сар тэнхлэгээ нэг эргэх хугацаандаа Дэлхийг нэг тойрдог. Тиймээс бид Сарны үргэлж нэг талыг нь хардаг.','Сарны бараан толбууд бол эрт цагт хайлмаг чулуугаар дүүрч царцсан өргөн уудам талууд юм. Цайвар өндөрлөг газруудад олон тооны солирын тогоо бий.','Бараг агааргүй тул тэнгэр нь өдөр ч хар харагдана. Туйлуудын байнгын сүүдэртэй зарим тогоонд усны мөс илэрсэн.','Сарны өндөрлөг · Дэлхий харагдах тал'],
 mars:['Чулуурхаг гариг','Ангарагийн хөрс, чулуулаг дахь төмөр исэлдэж улаан туяа үүсгэдэг. Салхинд боссон нарийн тоос тэнгэрийг ч улаавтар болгоно.','Өдгөө хүйтэн, хуурай энэ гариг дээр эрт цагт гол мөрөн урсаж, нуурууд тогтож байсныг хатсан голдирол, тунамал чулуулгаас мэдэж болно.','Жезеро тогоонд нэгэн цагт нуур байжээ. NASA-гийн Perseverance явагч 2021 онд энд газардсан. Гадаргын горимд түүний авсан бодит панорамыг эргүүлж үзээрэй.','Улаан хадны бэл'],
 jupiter:['Хийн аварга','Нарны аймгийн хамгийн том гаригийн өнгө өнгийн зурвас бол эсрэг чигт урсах үүлэн бүсүүд юм.','Бархасбадийн Их улаан толбо бол Дэлхийгээс ч өргөн асар том шуурга. Хэдэн зуун жил үргэлжилж буй энэ шуурга үүлний оройгоос доош хэдэн зуун километр гүнд хүрдэг.','Устөрөгч, гелий зонхилсон агаар мандал нь гүн рүүгээ нягтарна. Бууж зогсох хатуу гадаргагүй тул үүлэн дээгүүр нисэж ажиглана.','Их улаан толбоны дээгүүр'],
 saturn:['Хийн аварга','Санчирын цагаргийг мөс, чулуулгийн олон тэрбум хэлтэрхий бүрдүүлдэг. Зарим нь тоос шиг жижиг, зарим нь байшин шиг том.','Алсаас нэгдмэл харагдах цагариг үнэндээ олон бүс, завсартай. Дотор талын мөсөн хэсгүүд гаднах хэсгүүдээсээ хурдан тойрдог.','Санчирын агаар мандалд устөрөгч, гелий зонхилно. Буух хатуу гадаргагүй учир эндээс цагаргийг үүлний дээгүүрээс харна.','Цагаргийн доорх алтан үүлс'],
 uranus:['Мөсөн аварга','Тэнгэрийн вангийн тэнхлэг бараг 98° хазайсан. Тиймээс Нарыг тойрохдоо хажуугаараа өнхөрч буй мэт харагдана.','Тэнхлэгийн хазайлтаас болж нэг туйл нь олон жилийн турш нарны гэрэлд байх үед нөгөө туйлд нь урт шөнө үргэлжилдэг.','Агаар мандлын метан улаан гэрлийг шингээдэг тул гариг цэнхэр ногоон туяатай. Мөсөн аварга гэх нэр нь дотоод найрлагыг нь илтгэнэ. Буух хатуу гадарга байхгүй.','Цэнхэр ногоон манан дунд'],
 neptune:['Мөсөн аварга','Далайн ван дээр Нарны аймгийн хамгийн ширүүн салхи үлээнэ. Салхины хурд цагт 2 000 километрээс давж чадна.','Нарнаас хамгийн алс оршдог энэ гаригт очих нарны гэрэл дөрвөн цагаас урт зам туулдаг. Агаар мандалд нь түр зуурын бараан шуурга үүсэж, тод үүлс хурдтай нүүдэллэнэ.','Устөрөгч, гелий, метан бүхий агаар мандал гүн рүүгээ аажмаар нягтардаг. Буух хатуу гадаргагүй тул үүлэн давхаргын дээгүүр нисэж үзнэ.','Мөсөн үүлс ба бараан шуурга'],
 pluto:['Одой гариг','Плутоны зүрхэн хэлбэртэй цайвар бүсийн нэг талд хөлдсөн азотын уудам тал бий. Түүний захад усны мөсөн уулс сүндэрлэнэ.','Нарнаас алс орших Койперын бүсийн энэ одой гариг Сарнаас ч жижиг. Зууван замаар явахдаа зарим үед Далай вангаас Наранд илүү ойртдог.','Плутоныг ажиглахад азот, метан, нүүрстөрөгчийн дутуу исэл бүхий сийрэг агаар мандал илэрсэн. 2015 онд New Horizons хөлөг хажуугаар нь нисэж, гадаргын нарийвчилсан зургуудыг авчээ.','Азотын мөсөн тал']
}
const paths={
 cal:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
 pause:'M8 5v14m8-14v14',play:'M7 4l12 8-12 8z',fast:'M3 6l8 6-8 6zM13 6l8 6-8 6z',slow:'M21 6l-8 6 8 6zM11 6l-8 6 8 6z',
 layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.6 2.6Q12 12.3 12 14M12 17h.01',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',close:'M6 6l12 12M6 18L18 6',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',arrow:'M3 12h17m-6-6 6 6-6 6',back:'M21 12H4m6-6-6 6 6 6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M2 12h4m12 0h4M12 2v4m0 12v4M12 12h.1',
 diameter:'M21.4 12A9.4 9.4 0 1 1 2.6 12a9.4 9.4 0 1 1 18.8 0M6 18 18 6',
 star:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.3 1.3M18 18l1.3 1.3M5 19l1.3-1.3M18 6l1.3-1.3',
 orbit:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 4C2 4-5 27 13 19q12-6 8-13M21 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 land:'M2 20h20l-7-11-4 6-3-4zM5 3v5m-2-2 2 2 2-2M16 4h.01',air:'M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3',tag:'M3 3h9l10 10-9 9L3 12zM8 8h.1',
 system:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 photo:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.2'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path '+(k==='pause'?'style="stroke-width:3.7"':/^(fast|slow|play)$/.test(k)?'fill="currentColor" stroke-width=".7"':'')+' d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>{el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));if(el.title)el.setAttribute('aria-label',el.title)})
const giant=b=>b.T>=6&&b.T<=9
const typeOf=b=>notes[b.id][0], KM=d=>Math.round(d).toLocaleString('en-US').replaceAll(',',' ')+' км'
const nasa=b=>'https://science.nasa.gov/'+(b.id==='pluto'?'dwarf-planets/':'')+b.id+'/facts/'
const row=(a,b,i)=>'<div><dt>'+(i?icon(i):'')+a+'</dt><dd>'+b+'</dd></div>'
const distOf=b=>b.parent?len(sub(b.p,byId.earth.p)):b===sun?len(byId.earth.p):len(b.p)
const dLabel=b=>b.parent||b===sun?'Дэлхийгээс зай':'Нарнаас зай'
const period=b=>b===sun?'Галактикийг тойрох':b.parent?'Дэлхийг тойрох':'Нарыг тойрох'
function quick(b){
 $('quick').innerHTML=row('Диаметр',KM(b.R*2),'diameter')+row(dLabel(b),fmtKm(distOf(b)),'star')+row(period(b),b.per,'orbit')
 localize($('quick'))
}
function popup(markup){$('article').innerHTML=markup;localize($('article'));$('modal').showModal();$('modal').scrollTop=0}
function detail(){
 const b=sel;if(!b)return
 const a=notes[b.id]
 popup('<div class="eyebrow">'+a[0]+'</div><h2>'+b.n+'</h2><p>'+a[1]+'</p><p>'+a[2]+'</p><p>'+a[3]+'</p><dl>'+
 row('Диаметр',KM(b.R*2))+row(dLabel(b),KM(distOf(b)))+row('Гэрэл туулах хугацаа',fmtLight(distOf(b)))+row(period(b),b.per)+row('Тэнхлэгээ эргэх',b.day)+
 (!surface?row('Камераас гадарга хүртэл',fmtKm(Math.max(0,len(sub(cam.pos,b.p))-b.R))):'')+'</dl><small>'+(b.id==='pluto'?'New Horizons хөлгийн зурагт өмнөд туйл бүрэн багтаагүй тул дутуу хэсгийн өнгө, гадаргыг загварчилсан.<br><br>':'')+'Зайг сонгосон агшнаар ойролцоолсон. Хугацааг Дэлхийн нэгжээр илэрхийлэв. &nbsp; <a target="_blank" rel="noopener" href="'+nasa(b)+'">NASA Science ↗</a></small>')
}
$('more').onclick=$('location').onclick=detail
$('help').onclick=()=>popup(`<div class="eyebrow">Сансар 3D</div><h2>Удирдлага</h2>
<p>Доод эгнээнээс очих газраа сонгоод чирж эргүүлнэ. Хулганы дугуй эсвэл хоёр хуруугаар ойртуулж, холдуулна. + болон − товчийг удаан дарж зайг тасралтгүй өөрчилнө. Бай тэмдэгтэй товчоор анхны харагдацад буцна.</p>
<h3>Сансарт</h3><p>Зүүн дээд талын лого дээр дарж тойрог замуудыг бүхэлд нь харна. Цааш холдсоор Сүүн замд хүрнэ. Баруун дээд талын мушгиа тэмдэг, эсвэл давхаргын цэсээр хүссэн бүсдээ шууд очно. Баруун товчоор чирч, эсвэл WASD, Q, E товчоор ниснэ. Shift дарвал хурдасна. Огноог дарж одоогийн цагт шилжинэ. Зай авах товчоор хугацааг зогсоож, үргэлжлүүлнэ.</p>
<p>Холдох үед гариг нэг пиксел болтол жижгэрнэ. Нарийн сум тухайн гаригийг заана. Нэр дээр нь дарж ойртоорой. Хулганы дугуйгаар үргэлжлүүлэн ойртоход шууд гадарга эсвэл үүлэн давхаргад очно.</p>
<h3>Гадарга дээр</h3><p>Чирж эргэн тойрноо харна. 3D орчинд WASD эсвэл сумтай товчоор хөдөлнө. Дэлхий дээр Швейцарын Креста нуурын 360° зураг нээгдэнэ. Ангараг дээр бодит зураг болон 3D орчны хооронд шилжиж болно. Хулганы дугуйг хойш гүйлгэж хамгийн хол байрлалд хүргээд, дахин хойш гүйлгэвэл сансарт буцна. Мөн Esc дарж шууд буцаж болно.</p>
<h3>Цаг агаар</h3><p>Гаргийн нэрийн доорх товчоор шуургыг түр унтрааж болно. 3D орчинд дахин ороход шуурга автоматаар асна. Ангараг дээр тоос босож, Бархасбадь, Санчирын үүлэн дотор аянга цахилна. Тэнгэрийн ван, Далайн ван дээр салхи ширүүснэ. Эдгээр үзэгдлийн хурд, харагдах байдлыг загварчилсан.</p>
<small>NASA Science · <a href="https://science.nasa.gov/solar-system/planets/mars/10-things-dust-in-the-wind-on-mars-and-well-beyond/" target="_blank" rel="noopener">Ангарагийн тоос</a> · <a href="https://science.nasa.gov/photojournal/nasas-juno-mission-captures-lightning-on-jupiter/" target="_blank" rel="noopener">Бархасбадийн аянга</a> · <a href="https://science.nasa.gov/resource/lightning-flashing-on-saturn/" target="_blank" rel="noopener">Санчирын аянга</a> · <a href="https://science.nasa.gov/solar-system/10-things-tour-of-storms-across-the-solar-system/" target="_blank" rel="noopener">Гаргуудын шуурга</a></small>
<h3>Сүүн зам ба сансрын гүн</h3><p>Сүүн замын төвд Sagittarius A* дээр дарвал хар нүхний загвар нээгдэнэ. Эргүүлж үзээд EHT дурангийн зурагтай харьцуулаарай. Цааш холдоход хөрш галактикууд, сансрын тор, ажиглагдах орчлон харагдана. «Орчлон» товч хамгийн алсын түвшинд шууд хүргэнэ.</p>
<h3>Дүрслэл ба эх сурвалж</h3><p>Гаригийн хэмжээ, хоорондын зай нэг ижил масштабтай. Байрлалыг тойрог замын элементээр ойролцоолов. Эргэлтийн эхний өнцөг, гэрэлтүүлэг болон гадаргын 3D орчныг үзүүлэнгийн зориулалтаар тохируулсан. Үүлнүүд бодит цагийн цаг агаарыг харуулахгүй.</p>
<small>Гаригийн зургууд, одод — <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener">Solar System Scope</a> / INOVE, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Хэмжээ, шахалт, өнгө, гэрэлтүүлгийг тохируулсан. Плутоны зураггүй хэсгийг ойролцоолсон.<br><br>
<a href="https://science.nasa.gov/photojournal/pluto-color-map/" target="_blank" rel="noopener">Pluto PIA11707</a> — NASA/JHUAPL/SwRI.<br>
<a href="https://science.nasa.gov/photojournal/mastcam-zs-first-360-degree-panorama/" target="_blank" rel="noopener">Mars PIA24264</a> — NASA/JPL-Caltech/MSSS/ASU. Жезеро тогоо, 2021.02.21.<br>
<a href="https://commons.wikimedia.org/wiki/File:Crestasee_panosphere_20210614.jpg" target="_blank" rel="noopener">Crestasee panosphere 20210614</a> — Daniel Kraft, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>. Зургийг багасгаж, WebP хэлбэрээр шахсан.<br>
<a href="https://nso.edu/press-release/new-images-released-by-nsfs-inouye-solar-telescope/" target="_blank" rel="noopener">Нарны гадаргын зураг</a> — NSF/AURA/NSO · DKIST, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Зургийн хэсгийг ашиглаж, өнгө болон хөдөлгөөнийг загварчилсан.<br>
<a href="https://science.nasa.gov/svs/sdo-video-toolkit/" target="_blank" rel="noopener">SDO Video Toolkit</a> — NASA/SDO · NASA Goddard Space Flight Center, Tom Bridgman.<br>
Rocks Ground 05, Rocky Terrain, Gravelly Sand, Snow 02, Rock Face — Poly Haven, CC0.<br>
Галактикийн каталог — <a href="https://heasarc.gsfc.nasa.gov/W3Browse/all/neargalcat.html" target="_blank" rel="noopener">Karachentsev et al. (2013)</a>, <a href="https://heasarc.gsfc.nasa.gov/W3Browse/all/twomassrsc.html" target="_blank" rel="noopener">2MRS, Huchra et al. (2012)</a>, NASA HEASARC.<br>
Үлдэгдэл цацраг — <a href="https://lambda.gsfc.nasa.gov/product/wmap/dr5/ilc_map_info.html" target="_blank" rel="noopener">NASA LAMBDA, WMAP9 ILC</a>. Температурын зөрүүг хөхөөс улаан руу өнгөөр илэрхийлсэн. Сансрын торны бүтэц нь загвар.<br>
<a href="https://science.nasa.gov/photojournal/our-milky-way-gets-a-makeover-artist-concept/" target="_blank" rel="noopener">Сүүн замын зураг PIA10748</a> — NASA/JPL-Caltech, R. Hurt. Оддын цэгэн загвар нэмсэн.<br>
Ойрын оддын өгөгдөл — David Nash, <a href="https://github.com/astronexus/HYG-Database" target="_blank" rel="noopener">HYG 4.1</a>. 80 парсек доторх хэсгийг сонгож, координатыг хөрвүүлсэн. Уг өгөгдөл ба хөрвүүлсэн хувилбарын лиценз <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.<br>
Мэдээлэл — NASA Science. Тооцоолол — JPL-ийн тойрог замын ойролцоо элементүүд. Three.js · Manrope.</small>`)
$('close').onclick=()=>$('modal').close()
$('modal').onclick=e=>{if(e.target===$('modal')&&!$('modal').getBoundingClientRect().contains?.(e.target)){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close()}}




// universe.js
const LY=9.46073047258e12
const outer=[
 {name:'Хөрш галактикууд',type:'Галактикийн жижиг бүлэг',short:'Хөршүүд',d:8.9e6*LY,p:.4,blurb:'Сүүн зам, Андромеда, Гурвалжин болон олон жижиг галактик таталцлаар холбогдон нэг бүлэг үүсгэдэг.',more:'Энэ үзэгдэлд ойрын галактикуудын каталогийн байрлалыг ашиглав. Галактик бүрийн гэрэлт цэгийг танихад хялбар байлгахын тулд томруулсан. Нэр дээр дарж зайг харна.',link:'universe/galaxies/'},
 {name:'Ойрын орон зай',type:'Галактикийн каталогууд',short:'Бөөгнөрөл',d:108e6*LY,p:.78,blurb:'Галактикууд орон зайд жигд тархдаггүй. Зарим нь жижиг бүлэг, бусад нь аварга бөөгнөрөл үүсгэнэ.',more:'Энд Карaченцев ба хамтран зохиогчдын ойрын галактикуудын каталог, мөн 2MRS судалгааны өгөгдлийг ашиглав. Улаан шилжилтээс тооцсон зай нь галактикийн өөрийн хөдөлгөөнөөс шалтгаалж зөрөх боломжтой.',link:'universe/galaxies/'},
 {name:'Галактикийн зураглал',type:'2MRS · 42 969 галактик',short:'2MRS',d:1.34e9*LY,p:.45,blurb:'Цэг бүр нэг галактикийг төлөөлнө. Сүүн замын тоосонд халхлагдсан чиглэлд ажиглалт цөөн тул зураг дээр завсар гардаг.',more:'2MRS судалгааны чиглэл ба радиаль хурдыг ашиглаж, Хабблын тогтмолыг 70 км/с/Мпк гэж авсан. 840–24 000 км/с завсрын өгөгдлийг үзүүлэв. Энд харагдах хязгаар нь судалгааны түүврийн хүрээ юм.',link:'universe/galaxies/'},
 {name:'Сансрын тор',type:'Том хэмжээний бүтцийн загвар',short:'Сансрын тор',d:22e9*LY,p:.48,blurb:'Аварга хөндийнүүдийг заагласан утаслаг бүтцүүдийн уулзварт галактикийн бөөгнөрлүүд бий болдог.',more:'Каталогийн хамрах зайнаас цааших торон бүтцийг загварчлан дүрслэв. Эндэх гэрэлт нягтрал нь бодисын тархалтын жишээ. Цэгүүдийг тус тусдаа хэмжсэн галактик гэж ойлгож болохгүй.',link:'universe/galaxies/'},
 {name:'Ажиглагдах орчлон',type:'Диаметр ≈ 93 тэрбум гэрлийн жил',short:'Орчлон',d:149e9*LY,p:.38,blurb:'Бидэнд гэрэл нь хүрч амжсан орон зайн өнөөгийн радиус ойролцоогоор 46.5 тэрбум гэрлийн жил. Орчлонгийн нийт хэмжээ одоогоор тодорхойгүй.',more:'Гэрэл замдаа явах зуур орон зай тэлсэн тул өнөөгийн зай нь гэрлийн аялсан хугацаанаас тооцсон энгийн зайнаас их. Бөмбөлөг нь бидний ажиглах хязгаарыг бүдүүвчээр үзүүлнэ. Энэ нь биет хана биш. Үлдэгдэл цацрагийн горимд Их тэсрэлтээс хойш 380 мянга орчим жилийн дараах цацрагийн температурын өчүүхэн ялгааг NASA-гийн WMAP 9 жилийн хэмжилтээр, өнгөөр ялган томруулж харуулна.',link:'astrophysics/programs/physics-of-the-cosmos/big-bang-and-the-evolution-of-the-universe/'}
]
let catalogCloud=null,surveyCloud=null,webCloud=null,universeShell=null,showCMB=false
const farTags=[]
function cosmicTag(label,p,lo,hi,cb,important=false){
 const el=document.createElement('button')
 el.className='tag'+(important?' mainStar':'');namePin(el,label);el.hidden=true
 el.onclick=cb;$('starTags').append(el)
 farTags.push({el,p,lo,hi})
}
function setupCosmicTags(){
 cosmicTag('Sagittarius A*',new V(0,0,-26000),53000,365000,openHole)
 cosmicTag('Сүүн зам',new V(0,0,-26000),365000,3e8,()=>jump(4),true)
 const dict={MESSIER031:'Андромеда',MESSIER033:'Гурвалжин',LMC:'Том Магелланы үүл',SMC:'Жижиг Магелланы үүл',MESSIER081:'Бодегийн галактик',NGC5128:'Центавр A',MESSIER101:'M101',NGC253:'NGC 253',NGC0253:'NGC 253',NGC5194:'M51',NGC6822:'Барнардын галактик',IC1613:'IC 1613',NGC6946:'NGC 6946',NGC4594:'M104',NGC4258:'M106'}
 for(const [code,title] of Object.entries(dict)){
  const row=ASSET.group.find(a=>a[0]===code);if(!row)continue
  const pos=new V(...row.slice(1,4)).multiplyScalar(1e6)
  const dist=pos.length()
  cosmicTag(title,pos,dist*1.2,dist*10,()=>popup('<div class="eyebrow">Хөрш галактик</div><h2>'+title+'</h2><dl>'+rowHTML('Каталог',code)+rowHTML('Ойролцоох зай',prettyLY(dist))+'</dl><small>Karachentsev et al. (2013) · Updated Nearby Galaxy Catalog</small>'))
 }
}
function rowHTML(a,b){return row(a,b)}
function prettyLY(v){
 const unit=v>=1e9?'тэрбум ':v>=1e6?'сая ':''
 return (v/(v>=1e9?1e9:v>=1e6?1e6:1)).toLocaleString('en-US',{maximumFractionDigits:2}).replaceAll(',',' ')+' '+unit+'гэрлийн жил'
}
function placeFarTags(l,center,used,rects){
 for(const {el,p,lo,hi} of farTags){
  if(l<lo||l>=hi){el.hidden=true;continue}
  const u=p.clone().multiplyScalar(1/l).add(center).project(deepCam)
  const x=innerWidth*(u.x+1)*.5,y=innerHeight*(1-u.y)*.5
  if(u.z<0||u.z>1||x<innerWidth*(mobile()?.05:.31)||x>innerWidth-24||y<85||y>innerHeight*(mobile()?.54:.79)||used.some(([a,b])=>Math.abs(a-x)<112&&Math.abs(b-y)<(mobile()?23:32))){el.hidden=true;continue}
  el.hidden=false;pointName(el,x,y,0,rects,[],true);used.push([x,y])
 }
}
const decode=key=>Uint8Array.from(atob(ASSET[key]),ch=>ch.charCodeAt(0))
function groupGalaxies(){
 const list=[]
 for(const [name,x,y,z,w,m,t] of ASSET.group){
  if(name==='Milky Way')continue
  const f=clamp((-m-9)/11,.09,1.25)
  list.push(x,y,z,f*(t<1?1.28:.87),f*.94,f*(t<1?.76:1.22))
 }
 const obj=groupCloud(list,9)
 const power=Float32Array.from(ASSET.group.slice(1),r=>Math.max(.3,r[4])*.00326156)
 obj.geometry.setAttribute('diam',new THREE.BufferAttribute(power,1))
 obj.material.uniforms.ht={value:innerHeight*R3.getPixelRatio()}
 obj.material.vertexShader=`attribute float diam;attribute vec3 light;uniform float ht;varying vec3 vC; varying float theta;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
  theta=position.y*3.75;
  gl_PointSize=clamp(ht*(.003+.009*length(light)+diam*length(modelMatrix[0].xyz)/max(.1,-p.z)*1.98),2.,128.);
  vC=light;
 }`
 obj.material.fragmentShader=`varying vec3 vC;varying float theta;uniform float strength;
 void main(){vec2 q=gl_PointCoord-.5;q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
 q.y*=1.56+.6*sin(theta);float r=length(q),a=atan(q.y,q.x);
 float s=.59+.28*sin(2.*a+19.*r)+.11*sin(a*5.+52.*r);
 float v=exp(-r*7.4)*s+exp(-r*30.)*1.6;
 gl_FragColor=vec4((vC*v+vec3(1.,.68,.36)*exp(-r*21.))*strength*(1.-smoothstep(.37,.49,r)),1.);
 }`
 return obj
}
function distantSurvey(){
 const buf=decode('survey'),data=new DataView(buf.buffer),list=[]
 for(let i=0;i<buf.length;i+=7){
  const s=buf[i+6]/255
  list.push(data.getInt16(i,true)/24,data.getInt16(i+2,true)/24,data.getInt16(i+4,true)/24,.38+1.26*s,.47+.69*s,.82-.29*s)
 }
 return groupCloud(list,3.35)
}
// A seeded network of nodes and connecting filaments, in billions of light years.
// It illustrates the large-scale pattern without extrapolating survey coordinates.
function makeWeb(){
 const rng=randomizer(330),nodes=[],out=[]
 const gaussian=()=>rng()+rng()+rng()-1.5
 for(let i=0;i<1400;i++){
  const x=rng()*92-46,y=rng()*92-46,z=rng()*92-46
  if(x*x+y*y+z*z<46*46)nodes.push([x,y,z])
 }
 nodes.push([0,0,0])
 for(let i=0;i<nodes.length;i++){
  const [x,y,z]=nodes[i]
  const near=[]
  for(let j=0;j<nodes.length;j++)if(i!==j){
   const p=nodes[j],ds=(p[0]-x)**2+(p[1]-y)**2+(p[2]-z)**2
   near.push([ds,j])
  }
  near.sort((a,b)=>a[0]-b[0])
  for(const [ds,j] of near.slice(0,5)){
   if(j<i)continue
   const p=nodes[j],w=gaussian()*2.4,h=gaussian()*2.2,k=gaussian()*1.7,br=.27+rng()*.84
   for(let n=0;n<109;n++){
    const a=rng(),curve=a*(1-a)*4,spread=.12+rng()**3*1.44,hot=rng()>.81
    const v=br*(.32+rng()*.74)
    const px=x+(p[0]-x)*a+w*curve+gaussian()*spread,py=y+(p[1]-y)*a+h*curve+gaussian()*spread,pz=z+(p[2]-z)*a+k*curve+gaussian()*spread
    if(px*px+py*py+pz*pz<46.5**2)out.push(px,py,pz,v*(hot?1.3:.38),v*.67,v*(hot?.47:1.24))
   }
  }
 }
 return groupCloud(out,3.25)
}
function makeSkyBoundary(){
 const tx=new THREE.DataTexture(decode('temperature'),1024,512,THREE.RedFormat)
 tx.wrapS=THREE.RepeatWrapping;tx.magFilter=THREE.LinearFilter;tx.minFilter=THREE.LinearMipmapLinearFilter;tx.generateMipmaps=true;tx.needsUpdate=true
 const boundary=new THREE.Mesh(new THREE.SphereGeometry(46.5,168,96),new THREE.ShaderMaterial({
  vertexShader:basicVS,uniforms:{mapT:{value:tx},alpha:{value:1},heat:{value:0}},transparent:true,depthTest:false,depthWrite:false,blending:THREE.NormalBlending,
  fragmentShader:`uniform sampler2D mapT;uniform float alpha,heat;varying vec3 localP,P;
  void main(){
   vec3 n=normalize(localP);
   vec2 uv=vec2(fract(atan(n.x,-n.z)*.159154943+1.),.5+asin(clamp(n.y,-1.,1.))*.318309886);
   float t=texture2D(mapT,uv).r;
   vec3 cool=mix(vec3(.016,.04,.21),vec3(.09,.63,.87),smoothstep(.19,.48,t));
   vec3 warm=mix(vec3(1.,.77,.31),vec3(.81,.072,.02),smoothstep(.54,.85,t));
   vec3 cmb=mix(cool,warm,smoothstep(.41,.59,t));
   float rim=pow(1.-abs(dot(normalize(-P),n)),2.1);
   vec3 face=mix(vec3(.04,.10,.25),cmb,.56)+vec3(.22,.56,1.)*rim;
   gl_FragColor=vec4(mix(face,cmb,heat),alpha*mix(.17+.8*rim,1.,heat));
  }`
 }))
 boundary.renderOrder=12;boundary.frustumCulled=false;deepScene.add(boundary);return boundary
}
function showBeyond(l,center,set,pixels){
 if(l>94000&&!catalogCloud)catalogCloud=groupGalaxies()
 if(catalogCloud){
  catalogCloud.material.uniforms.ht.value=Math.min(innerWidth,innerHeight)*R3.getPixelRatio()
  set(catalogCloud,l/1e6,clamp((l-94000)/440000)*clamp((2.8e8-l)/1.9e8))
 }
 if(l>3e6&&!surveyCloud)surveyCloud=distantSurvey()
 if(surveyCloud)set(surveyCloud,l/1e6,clamp((l-3e6)/4e7)*clamp((4.5e9-l)/3.6e9)*clamp(1.5e9/l,.2,1.2)*pixels)
 if(l>1.1e9&&!webCloud)webCloud=makeWeb()
 if(webCloud)set(webCloud,l/1e9,clamp((l-1.1e9)/2.9e9)*pixels*clamp(73e9/l,.45,1.6))
 if(l>43e9&&!universeShell)universeShell=makeSkyBoundary()
 if(universeShell){
  universeShell.visible=l>46.6e9
  universeShell.scale.setScalar(1e9/l);universeShell.position.copy(center)
  universeShell.material.uniforms.alpha.value=clamp((l-46.6e9)/35e9)
  universeShell.material.uniforms.heat.value=showCMB?1:0
 }
}




// blackhole.js
let holeMode=false,holeDistance=17,holeSky
const singularity=new THREE.Scene()
function closeHole(){
 if(!holeMode)return
 holeMode=false;$('mk').hidden=false;$('readFar').innerHTML='Дэлгэрэнгүй '+icon('arrow')
 $('far').hidden=$('special').hidden=true;document.body.classList.remove('deep')
 $('levels').hidden=false;$('clock').hidden=false;level=-1
}
function openHole(){
 if(surface)leave(sel)
 changeId++;$('fade').style.opacity=0;keys.clear();anim=cruise=null
 setSel(null)
 holeMode=true;cam.yaw=.22;cam.pitch=.205;holeDistance=mobile()?23:17
 cam.focus=null;level=-2
 for(const id of ['starTags','mk','levels','options','clock','speeds'])$(id).hidden=true
 $('far').hidden=false
 $('farType').textContent='Сүүн замын төв · 3D загвар'
 $('farName').textContent='Sagittarius A*'
 $('farIntro').textContent='Энэ аварга хар нүх Нарнаас дөрвөн сая орчим дахин их масстай. Таталцал нь халуун хийнээс ирэх гэрлийг муруйлгадаг.'
 $('readFar').textContent='EHT дурангийн зураг  ↗'
 $('special').hidden=false;$('special').textContent='Сүүн зам руу буцах'
 $('farDistance').textContent='Дэлхийгээс ≈ 26 000 гэрлийн жил'
 localize($('far'))
 if(!holeSky){
  holeSky=new THREE.Mesh(new THREE.SphereGeometry(55,48,24),new THREE.ShaderMaterial({
   side:THREE.BackSide,depthWrite:false,depthTest:false,vertexShader:domeVS,fragmentShader:lensFS,
   uniforms:{radius:{value:17},eye:{value:new V()},sky:{value:acquire('space')},clockTime:{value:0},swirls:{value:randomField()}}
  }));singularity.add(holeSky)
 }
}
function holePhoto(){
 popup('<div class="eyebrow">EHT · Радио ажиглалт</div><h2>Sagittarius A*</h2><img style="width:100%;max-height:42vh;object-fit:contain;background:black;border-radius:12px" src="'+ASSET.eht+'" alt="Sagittarius A*"><p>2017 онд олон радио дурангаар цуглуулсан өгөгдлөөс сэргээн бүтээж, 2022 онд нийтэлсэн зураг. Бараан хэсгийг хүрээлсэн цагариг нь халуун хийнээс ирсэн цацраг юм.</p><p>3D горимд гэрэл хэрхэн муруйхыг харуулахын тулд эргэлтгүй хар нүх, нимгэн хийн дискээр загварчлав. Бодит хийн хэлбэр, өнгө өөр байж болно.</p><small><a href="https://www.eso.org/public/images/eso2208-eht-mwa/" target="_blank" rel="noopener">EHT Collaboration / ESO</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></small>')
}
function drawHole(){
 layout()
 const dir=dirOf(cam.yaw,cam.pitch)
 bgCam.lookAt(-dir[0],-dir[1],-dir[2])
 const u=holeSky.material.uniforms;u.radius.value=holeDistance;u.eye.value.fromArray(dir);u.clockTime.value=elapsed
 R3.clear();R3.render(singularity,bgCam)
}
const lensFS=`
 varying vec3 vD;
 uniform sampler2D sky,swirls;
 uniform float radius,clockTime;
 uniform vec3 eye;
 float grain(vec2 q){return textureLod(swirls,q,0.).r;}
 vec3 emission(vec3 hit,float r,vec3 ray){
  float phi=atan(hit.z,hit.x)-clockTime*2.5*pow(max(1.,r),-1.5);
  vec2 p=vec2(cos(phi),sin(phi))*r;
  float k=grain(p*.0018)*.82;
  float a=grain(vec2(r*.23,k+.01*p.y))*.21+grain(p*.016)*.34+grain(p*.04)*.14;
  float wisps=grain(vec2(r*.11+.032*a,.023*p.x+.024*p.y));
  float spin=dot(normalize(vec3(-hit.z,0.,hit.x)),ray);
  float b=mix(.39,1.35,.5+.5*spin);
  float flux=(.43+a+.54*wisps)*b*pow(3.3/max(r,2.),1.95);
  flux*=smoothstep(2.64,3.43,r)*(1.-smoothstep(9.,16.,r));
  return mix(vec3(1.,.198,.03),vec3(1.,.84,.53),clamp(flux,0.,1.))*flux*1.92;
 }
 void main(){
  vec3 ray=normalize(vD),r0=normalize(eye),p=ray-r0*dot(ray,r0);
  float s=max(.00001,length(p));
  vec3 tang=p/s;
  float u=1./radius,v=-dot(ray,r0)*sqrt(1.-u)*u/s;
  float impact=s*radius/sqrt(1.-u);
  float border=abs(impact-2.598076);
  vec3 rgb=vec3(0.);
  float a=0.,node=atan(-r0.y,tang.y);
  if(node<.0001)node+=3.14159265;
  // Schwarzschild null orbit, inverse radius in units of the horizon radius.
  const float da=.064;
  for(int j=0;j<136;j++){
   float u0=u;
   v+=.5*da*u*(1.5*u-1.);u+=da*v;v+=.5*da*u*(1.5*u-1.);
   if(a+da>=node){
    float r=1./max(.00001,mix(u0,u,(node-a)/da));
    if(r>2.64&&r<16.){
     vec3 hit=r0*cos(node)+tang*sin(node);
     rgb+=emission(hit,r,ray);
    }
    node+=3.14159265;
   }
   if(u>=1.)break;
   if(u<=0.){
    float w=a+da*u0/(u0-u);
    vec3 farDir=r0*cos(w)+tang*sin(w);
    vec2 st=vec2(atan(farDir.z,farDir.x)*.159155+.5,asin(clamp(farDir.y,-1.,1.))*.31831+.5);
    rgb+=textureLod(sky,st,1.).rgb*vec3(.58,.65,.82)+vec3(.006,.011,.023);
    break;
   }
   a+=da;
  }
  float f=.86*exp(-border*68.)+.25*exp(-border*8.)+.04*exp(-border*1.3);
  rgb+=vec3(1.,.57,.29)*f;
  gl_FragColor=vec4(pow(vec3(1.)-exp(-rgb),vec3(.84)),1.);
 }`




// cosmos.js
const MAXDIST=LY*149e9
const zones=[
 {name:'Нарны аймаг',type:'Гаригуудын тойрог зам',d:AU*14,p:.92,blurb:'Нарны татах хүч найман гариг, тэдгээрийн дагуул, одой гариг болон олон сая жижиг биетийг нэг системд барьж байдаг.',more:'Нарны ойрын дөрвөн гариг чулуурхаг гадаргатай. Тэдний цаана хийн болон мөсөн аварга дөрвөн гариг бий. Тойрог замуудын бодит ялгааг харахын тулд цааш холдоорой.',link:'solar-system/'},
 {name:'Койперын бүс',type:'Мөсөн биетүүдийн бүс',d:AU*165,p:.59,blurb:'Далайн вангийн тойрог замаас цааш мөсөн биетүүдийн өргөн бүс бий. Плутон энэ бүсэд оршдог.',more:'Бүсийн үндсэн хэсэг Нарнаас 30–50 одон орны нэгж зайд оршдог. Нэг одон орны нэгж (AU) нь Дэлхий, Нар хоёрын хоорондох дундаж зайтай ойролцоо. Цэнхэр цэгүүд нь бүсийн ерөнхий хэлбэрийг харуулсан загвар.',link:'solar-system/kuiper-belt/facts/'},
 {name:'Оортын үүл',type:'Таамагласан бүтэц',d:AU*308000,p:.47,blurb:'Нарны аймгийг бүх талаас нь хүрээлсэн мөсөн биетүүдийн аварга үүл бий гэж үздэг. Урт үет сүүлт оддын ихэнх нь эндээс ирдэг байж магадгүй.',more:'Оортын үүлийг шууд зураглаж амжаагүй. Дотоод хил нь Нарнаас 2 000–5 000 AU, гадаад хил нь 10 000–100 000 AU зайд байж магадгүй. Цэгүүдээр түүний таамагласан бөмбөлөг хэлбэрийг дүрслэв. Биетүүдийн тоо, тархалтыг үзүүлэнгийн зорилгоор сонгосон.',link:'solar-system/oort-cloud/facts/'},
 {name:'Ойрын одод',type:'Од хоорондын орон зай',d:LY*32,p:.61,blurb:'Наранд хамгийн ойр од болох Проксима Центавраас гэрэл бидэнд хүрэхэд дөрөв гаруй жил зарцуулдаг.',more:'Одны нэрийг дарж Нарнаас хэр хол байгааг үзнэ. Энд HYG 4.1 каталогийн 80 парсек доторх оддыг байрлуулсан. Харагдах байдлыг сайжруулахын тулд цэгүүдийн хэмжээ, гэрэлтэлтийг тохируулав. Цааш холдоход галактикийн оддын ерөнхий тархалт харагдана.',link:'universe/stars/'},
 {name:'Сүүн зам',type:'Хөндлөвчтэй мушгиа галактик',d:LY*156000,p:.99,blurb:'Манай Нар Сүүн замын төвөөс ойролцоогоор 26 мянган гэрлийн жилийн зайд, Орионы салаанд оршдог.',more:'Галактикийн одод төвийн зузаан хөндлөвч, түүнийг ороосон мушгиа салаанууд бүхий хавтгай дискэнд голлон тархдаг. Диск нь 100 мянга гаруй гэрлийн жилийн өргөнтэй. NASA-гийн уран дүрслэлд тулгуурлан эзлэхүүнтэй загвар бүтээсэн. Алсын цэгүүд оддын тархалтыг төлөөлнө.',link:'photojournal/our-milky-way-gets-a-makeover-artist-concept/'}
]
const deepScene=new THREE.Scene(),deepCam=new THREE.PerspectiveCamera(50,1,.000001,1500)
const spaceRand=randomizer(105),galMap=acquire('galaxy')
let level=-1,cruise=null,galDisk=null,starGroup=null
zones.push(...outer)
const bandAt=d=>d<2.6*AU?-1:d<56*AU?0:d<1080*AU?1:d<7*LY?2:d<1700*LY?3:d<460000*LY?4:d<2.1e7*LY?5:d<2.8e8*LY?6:d<2.5e9*LY?7:d<62e9*LY?8:9
function groupCloud(list,size){
 const g=new THREE.BufferGeometry(),a=[],c=[]
 for(let i=0;i<list.length;i+=6){a.push(list[i],list[i+1],list[i+2]);c.push(list[i+3],list[i+4],list[i+5])}
 g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('light',new THREE.Float32BufferAttribute(c,3))
 const cloud=new THREE.Points(g,new THREE.ShaderMaterial({
 uniforms:{size:{value:size*R3.getPixelRatio()},strength:{value:1}},depthTest:false,depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
 vertexShader:`attribute vec3 light;varying vec3 vC;uniform float size;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
 float z=max(.1,-p.z);gl_PointSize=size*clamp(1./sqrt(z),.35,2.4)*(.84+.29*length(light));vC=light*min(1.,1./z*2.3);}`,
 fragmentShader:`varying vec3 vC;uniform float strength;
 void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p);float l=.89*exp(-r*29.)+.11*exp(-r*7.);gl_FragColor=vec4(l*strength*vC,1.);}`
 }))
 cloud.frustumCulled=false;deepScene.add(cloud);return cloud
}
function buildRegion(flat){
 const list=[],rnd=spaceRand
 for(let i=0;i<(flat?12800:67000);i++){
  const r=flat?30+Math.pow(rnd(),.69)*20:3000+97000*Math.pow(rnd(),i%4===0?.12:.62)
  const y=flat?(rnd()+rnd()+rnd()-1.5)*(.15+rnd()*.16):rnd()*2-1
  const t=TAU*rnd(),k=Math.sqrt(1-y*y)*r,c=(.09+Math.pow(rnd(),4)*.69)
  list.push(Math.sin(t)*k,y*r,Math.cos(t)*k,c*.57,c*.79,c)
 }
 return groupCloud(list,flat?3.65:3.1)
}
const kuiper=buildRegion(true),oort=buildRegion(false)
const starNames={'Proxima Centauri':'Проксима Центавр','Rigil Kentaurus':'Альфа Центавр A','Sirius':'Сириус',"Barnard's Star":'Барнардын од','Wolf 359':'Вольф 359','Procyon':'Процион','Vega':'Вега','Altair':'Алтаир','Arcturus':'Арктур','Fomalhaut':'Фомальгаут','Capella':'Капелла','Pollux':'Поллукс','Denebola':'Денебола','Castor':'Кастор','Regulus':'Регул','Aldebaran':'Альдебаран'}
const labels=[]
function makeTag(name,position,action,main=false){
 const el=document.createElement('button')
 el.className='tag'+(main?' mainStar':'');namePin(el,name);el.hidden=true;el.onclick=action;$('starTags').append(el)
 labels.push({el,position,main})
}
function buildNeighborhood(){
 const list=[]
 makeTag('Нарны аймаг',new V(),()=>jump(1),true)
 for(const [name,x,y,z,mag,ci] of ASSET.near){
  const pos=new V(.494109*x-.44483*y+.746982*z,-.867666*x-.198076*y+.455984*z,.054876*x+.873437*y+.483835*z)
  const f=starNames[name]?1.52:clamp(1.-mag*.078,.21,1.17)*.64
  list.push(pos.x,pos.y,pos.z,f*clamp(.89+ci*.26,.5,1.),f*clamp(1.-ci*.16),f*clamp(1.21-ci*.4,.38,1.))
  if(starNames[name]){
   makeTag(starNames[name],pos,()=>popup('<div class="eyebrow">Ойрын одод</div><h2>'+starNames[name]+'</h2><p>'+name+'</p><dl>'+row('Нарнаас зай',pos.length().toFixed(2)+' гэрлийн жил')+row('Үнэмлэхүй одны хэмжээ',mag.toFixed(1))+'</dl><small>HYG 4.1 · Одны зайг каталогийн координатаас тооцов.</small>'))
  }
 }
 return groupCloud(list,4)
}
const neighbors=buildNeighborhood()
setupCosmicTags()
function buildGalaxy(){
 const tmp=document.createElement('canvas');tmp.width=tmp.height=768
 const ctx=tmp.getContext('2d');ctx.drawImage(galMap.image,0,0,768,768)
 const rgb=ctx.getImageData(0,0,768,768).data,list=[],rnd=spaceRand
 for(let i=0;i<395000;i++){
   const u=rnd(),v=rnd(),k=(Math.floor(v*768)*768+Math.floor(u*768))*4
   const a=rgb[k]/255,b=rgb[k+1]/255,c=rgb[k+2]/255
   if(b<.055||rnd()>b*1.15)continue
   const r=Math.hypot(u-.5,v-.5),h=(rnd()+rnd()+rnd()-1.5)*(2150+8700*Math.exp(-r*17))
   const intensity=(.18+Math.pow(rnd(),7)*1.46)
   list.push((u-.5)*116000,h,(v-.5)*116000,a*intensity,b*intensity,c*intensity)
 }
 starGroup=groupCloud(list,2.3)
 galDisk=new THREE.Mesh(new THREE.PlaneGeometry(116000,116000),new THREE.ShaderMaterial({
 uniforms:{image:{value:galMap},opacity:{value:1}},vertexShader:basicVS,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true,blending:THREE.AdditiveBlending,
 fragmentShader:`uniform sampler2D image;uniform float opacity;varying vec2 tc;
 void main(){vec3 c=texture2D(image,tc).rgb;gl_FragColor=vec4(pow(c,vec3(1.34,1.39,1.27))*vec3(1.11,1.13,1.28)*opacity,1.);}`
 }))
 galDisk.rotation.x=-Math.PI/2;galDisk.frustumCulled=false;deepScene.add(galDisk)
}
function jump(index){
 closeHole()
 changeId++;$('fade').style.opacity=0
 if(surface)leave(sel)
 $('options').hidden=true;anim=null;cam.focus=sun;cam.pv=[0,0,0];setSel(null)
 showL=true;showO=orbG.visible=true;syncToggles()
 const area=zones[index]
 cruise={from:cam.dist,to:area.d,y:cam.yaw,p:cam.pitch,dy:Math.atan2(Math.sin(.30-cam.yaw),Math.cos(.30-cam.yaw)),pitch:area.p,t:reduced?1:0,dur:clamp(Math.abs(Math.log(area.d/cam.dist))*.108,.85,3.05)}
}
function moveScale(dt){
 if(!cruise)return
 const a=cruise,t=ease(clamp(a.t+=dt/a.dur))
 cam.dist=Math.exp(Math.log(a.from)+(Math.log(a.to)-Math.log(a.from))*t)
 cam.pitch=a.p+(a.pitch-a.p)*t;cam.yaw=a.y+a.dy*t
 if(t>=1)cruise=null
}
function fillFar(i){
 level=i
 $('special').hidden=!(i===4||i===9)
 $('special').textContent=i===4?'Төвийн хар нүх рүү очих':showCMB?'Сансрын торыг харах':'Үлдэгдэл цацраг · WMAP'
 const active=i>=0&&!surface
 $('far').hidden=!active
 $('info').hidden=!!surface||active||!sel
 document.body.classList.toggle('deep',active)
 if(active){
  const zone=zones[i]
  $('farType').textContent=zone.type;$('farName').textContent=zone.name;$('farIntro').textContent=zone.blurb
  $('levels').querySelectorAll('button').forEach((bt,k)=>{bt.classList.toggle('chosen',i===k);bt.hidden=!(k===0||k===4||k===9||Math.abs(i-k)<=1)})
 }
 localize($('far'))
}
function showFar(){
 if(holeMode){holePhoto();return}
 const z=zones[level]
 popup('<div class="eyebrow">'+z.type+'</div><h2>'+z.name+'</h2><p>'+z.blurb+'</p><p>'+z.more+'</p><small><a href="https://science.nasa.gov/'+z.link+'" target="_blank" rel="noopener">NASA Science ↗</a></small>')
}
$('readFar').onclick=showFar
$('special').onclick=()=>{if(holeMode)jump(4);else if(level===4)openHole();else if(level===9){showCMB=!showCMB;fillFar(9)}}
$('visitHole').onclick=openHole
$('galaxy').onclick=()=>jump(4)
zones.forEach((z,i)=>{
 const bt=document.createElement('button')
 bt.textContent=z.short||z.name;bt.onclick=()=>jump(i);$('levels').append(bt)
 if(i){const m=bt.cloneNode(true);m.textContent=z.name;m.onclick=()=>jump(i);$('destinations').append(m)}
})
function farEffects(){
 const d=cam.dist,l=d/LY,au=d/AU
 const idx=surface||anim?-1:bandAt(d)
 if(idx!==level)fillFar(idx)
 if(idx>=0){
  const distanceText=idx===9?'Радиус  ·  46.5 тэрбум гэрлийн жил':'Харах зай  ·  '+(l>=.05?prettyLY(l):au.toLocaleString('en-US',{maximumFractionDigits:1}).replaceAll(',',' ')+' AU')
  const formatted=english?englishPhrase(distanceText):distanceText
  if($('farDistance').textContent!==formatted)$('farDistance').textContent=formatted
 }
 dome.visible=l<1000
 dome.material.uniforms.opacity.value=1.-clamp(l/1000)
 if(l>750&&!galDisk)buildGalaxy()
}
function deepRender(){
 const d=cam.dist,au=d/AU,l=d/LY
 if(au<7||surface){$('starTags').hidden=true;return}
 deepCam.copy(camera);deepCam.near=.00001;deepCam.far=1000;deepCam.updateProjectionMatrix()
 const center=new V(...cam.pos).multiplyScalar(-1/d)
 const shift=ease(clamp((l-9700)/122000))
 center.z+=shift*26000/l
 function set(obj,s,f){
  obj.visible=f>.001
  if(!obj.visible)return
  obj.scale.setScalar(1/s);obj.position.copy(center)
  obj.material.uniforms.strength.value=f
 }
 const pixels=clamp(Math.min(innerWidth/.96,innerHeight)/880,.32,1.55)
 set(kuiper,au,1.46*pixels*clamp((au-7)/24)*clamp((1100-au)/650))
 set(oort,au,1.12*pixels*clamp((au-490)/2700)*clamp((18-l)/12))
 set(neighbors,l,clamp((l-.31)/4)*clamp((4300-l)/3500))
 if(galDisk){
  let f=clamp(Math.log10(Math.max(1,l/720))*.75)*clamp((22e6-l)/18e6)
  set(starGroup,l,f*Math.pow(pixels,1.72)*.66*clamp((156000/l)**1.86,0,1.05))
  galDisk.visible=f>0
  if(f>0){
   starGroup.position.z-=26000/l
   galDisk.position.copy(starGroup.position);galDisk.scale.setScalar(1/l)
   galDisk.material.uniforms.opacity.value=f*.94
  }
 }
 showBeyond(l,center,set,pixels)
 R3.clearDepth();R3.render(deepScene,deepCam)
 const tag=$('starTags');tag.hidden=!(showL&&au>900&&!anim)
 if(tag.hidden)return
 const used=[],rects=[]
 for(const {el,position,main} of labels){
  if(l>=365000||!main&&(l<3||l>370||position.length()>l*1.1)){el.hidden=true;continue}
  const q=position.clone().multiplyScalar(1/l).add(center).project(deepCam),x=innerWidth*.5*(1+q.x),y=innerHeight*.5*(1-q.y)
  if(q.z>1||q.z<0||x<innerWidth*(mobile()?.08:.33)||x>innerWidth-42||y<102||y>innerHeight*(mobile()?.57:.79)||used.some(([a,b])=>Math.abs(x-a)<(mobile()?91:128)&&Math.abs(y-b)<34)){el.hidden=true;continue}
  el.hidden=false;pointName(el,x,y,0,rects,[],true);used.push([x,y])
 }
 placeFarTags(l,center,used,rects)
}




// language.js
// UI translations are keyed by the original phrases. The orbital model,
// control state and camera do not depend on the active language.
let english=false
try{english=localStorage.getItem('solar.viewer.language')==='en'}catch{}
const words=new Map()
const englishBodies={
 sun:['Sun','Star · G2V','Hydrogen nuclei fuse into helium at the Sun’s core. The energy they release reaches us as light and heat.','The visible layer of the Sun is called the photosphere. Its temperature reaches about 5,500 °C. Hot plasma rises and cool plasma sinks, giving the surface a grainy appearance.','Sunspots look dark because they are cooler than their surroundings. Plasma follows magnetic field lines in enormous loops.','Photosphere · Plasma loops'],
 mercury:['Mercury','Rocky planet','Mercury is the closest planet to the Sun. It circles the Sun more than four times in one Earth year.','Mercury lacks a thick atmosphere to trap heat. The dayside gets very hot and the night side cools rapidly. The interval between two sunrises is 176 Earth days.','Sunlight never reaches the floors of some deep polar craters. Water ice can survive in those shadows.','Cratered plains'],
 venus:['Venus','Rocky planet','Venus is the second planet from the Sun. Its dense atmosphere traps so much heat that its surface is hotter than Mercury’s.','The greenhouse effect of the carbon dioxide atmosphere raises surface temperatures to about 467 °C. Clouds of sulfuric acid droplets hide the ground.','Venus spins slowly in the opposite direction to most planets. One rotation takes longer than a full trip around the Sun.','Volcanic valley'],
 earth:['Earth','Rocky planet','Oceans cover about 71% of Earth’s surface. Seen from space, our planet looks blue.','Earth is the only world known to support life. Water moves between the oceans, land and atmosphere as a liquid, a solid and a gas.','The atmosphere is about 78% nitrogen and 21% oxygen. Earth’s tilted axis gives each hemisphere a cycle of seasons as we orbit the Sun.','Alps · Frozen lake'],
 moon:['Moon','Earth’s natural satellite','The Moon turns once on its axis in the time it takes to orbit Earth. This keeps the same side facing us.','The dark patches are wide, ancient plains of solidified lava. The bright highlands are covered in impact craters.','With almost no atmosphere, the Moon has black skies even in daylight. Water ice has been found in permanently shaded polar craters.','Lunar highlands · Near side'],
 mars:['Mars','Rocky planet','Iron oxides give Martian rocks and soil their red color. Fine dust in the wind also tints the sky.','Mars is cold and dry today. Ancient channels and sedimentary rocks show that rivers flowed and lakes once filled basins here.','Jezero Crater was once a lake. NASA’s Perseverance rover landed there in 2021. Switch to the panorama on the surface to see its photographs.','Red cliffs'],
 jupiter:['Jupiter','Gas giant','Clouds streaming in opposite directions form colorful bands around the largest planet in the Solar System.','The Great Red Spot is a storm wider than Earth. It has lasted for centuries and extends hundreds of kilometers below the clouds.','The hydrogen and helium atmosphere grows denser with depth. With no solid ground to land on, we explore from above the clouds.','Above the Great Red Spot'],
 saturn:['Saturn','Gas giant','Billions of pieces of ice and rock form Saturn’s rings. Some are as small as dust, others as big as houses.','Up close, the rings resolve into bands and gaps. Icy particles in the inner rings orbit faster than those farther out.','Saturn’s atmosphere is mostly hydrogen and helium. It has no solid surface, so this view looks up at the rings from the cloud tops.','Golden clouds beneath the rings'],
 uranus:['Uranus','Ice giant','The spin axis of Uranus tilts almost 98°. The planet appears to roll on its side as it orbits the Sun.','The tilt leaves one pole in sunlight for many years while the other experiences a long night.','Methane absorbs red light, giving Uranus its blue-green color. The term ice giant refers to its interior composition. There is no solid ground to stand on.','Inside the blue-green haze'],
 neptune:['Neptune','Ice giant','The fastest winds in the Solar System blow across Neptune. They can exceed 2,000 kilometers per hour.','Sunlight takes more than four hours to reach this distant planet. Dark storms form and fade while bright clouds race across the atmosphere.','The hydrogen, helium and methane atmosphere grows denser with depth. We fly above the clouds because there is no solid surface.','Ice clouds above a dark storm'],
 pluto:['Pluto','Dwarf planet','A vast plain of frozen nitrogen fills one side of Pluto’s bright heart. Mountains of water ice rise along its edge.','This Kuiper Belt dwarf planet is smaller than our Moon. Its elongated orbit sometimes brings it closer to the Sun than Neptune.','Pluto has a thin atmosphere of nitrogen, methane and carbon monoxide. In 2015, New Horizons flew past and photographed the surface in detail.','Nitrogen ice plain']
}
for(const b of B){
 const [name,...values]=englishBodies[b.id]
 words.set(b.n,name)
 notes[b.id].forEach((line,i)=>words.set(line,values[i]))
}
const englishZones=[
 ['Solar System','Planetary orbits','The Sun’s gravity holds eight planets, their moons, dwarf planets and millions of smaller bodies in orbit.','The inner four planets are rocky. Gas and ice giants orbit farther out. Zoom out to compare the spacing of their orbits.'],
 ['Kuiper Belt','Icy bodies','Beyond Neptune lies a broad belt of icy objects. Pluto is one of them.','Most of the belt lies 30 to 50 astronomical units from the Sun. One AU is the average Earth–Sun distance. The blue points illustrate the shape of the belt.'],
 ['Oort Cloud','Proposed structure','A distant sphere of icy bodies may surround our Solar System. Many long-period comets may start their journeys here.','The Oort Cloud has never been imaged directly. Its inner edge may lie 2,000–5,000 AU from the Sun and its outer edge 10,000–100,000 AU away. The number and distribution of points are illustrative.'],
 ['Nearby stars','Interstellar space','Light from Proxima Centauri, the nearest star to the Sun, takes just over four years to reach us.','Select a star to see its distance from the Sun. This view uses stars within 80 parsecs from the HYG 4.1 catalog. Brightness and size are adjusted for visibility. At greater distances the points represent the overall distribution of stars.'],
 ['Milky Way','Barred spiral galaxy','The Sun lies in the Orion Spur, about 26,000 light-years from the center of our galaxy.','Spiral arms wind around a thick central bar in a disk over 100,000 light-years wide. This 3D model is based on a NASA illustration. Distant points represent the distribution of stars.'],
 ['Local Group','Neighboring galaxies','Gravity binds the Milky Way, Andromeda, Triangulum and many smaller galaxies together.','Positions come from a catalog of nearby galaxies. Bright points are enlarged for visibility. Select a name to see the distance.','Neighbors'],
 ['Local Universe','Galaxy catalogs','Galaxies gather in groups and enormous clusters, leaving wide gaps between them.','This view uses the nearby galaxy catalog by Karachentsev and colleagues and the 2MRS survey. A galaxy’s own motion can introduce errors in distances estimated from redshift.','Clusters'],
 ['Galaxy survey','2MRS · 42,969 galaxies','Each point represents one galaxy. Dust in the Milky Way obscures some directions, creating gaps in the survey.','Positions use 2MRS sky coordinates and radial velocities from 840 to 24,000 km/s, assuming a Hubble constant of 70 km/s/Mpc. The outer edge marks the extent of this sample.','2MRS'],
 ['Cosmic web','Large-scale structure model','Galaxy clusters form where long filaments meet around enormous voids.','Beyond the catalog, a model illustrates how matter gathers in the cosmic web. The luminous points show a simulated distribution of matter.','Cosmic web'],
 ['Observable universe','Diameter ≈ 93 billion light-years','Light has reached us from a region whose present radius is about 46.5 billion light-years. The size of the entire universe remains unknown.','Space expanded while the light traveled, so the current distance exceeds the distance estimated from travel time alone. The sphere marks our observing limit. The microwave background view uses nine years of NASA WMAP observations. The colors emphasize tiny temperature differences in radiation from about 380,000 years after the Big Bang.','Universe']
]
zones.forEach((z,i)=>['name','type','blurb','more','short'].forEach((k,j)=>{if(z[k])words.set(z[k],englishZones[i][j])}))
for(const [en,mn] of Object.entries(starNames))words.set(mn,en)
SPD.forEach((s,i)=>words.set(s[1],['Paused','Real time','1 s = 1 min','1 s = 1 hour','1 s = 1 day','1 s = 7 days','1 s = 1 month','1 s = 1 year'][i]))
const phrases=`Сансар|Space
Сансар 3D|Space 3D
Сансрын интерактив 3D дүрслэл|Interactive 3D view of space
Нарны аймгийг бүхэлд нь харах|Show the Solar System
Одоогийн цагт очих|Go to the current time
Удаашруулах|Slow down
Түр зогсоох|Pause
Үргэлжлүүлэх|Resume
Хурдасгах|Speed up
Хурд сонгох|Choose speed
Сүүн замыг бүтнээр нь харах|Show the entire Milky Way
Харагдац|View options
Удирдлага ба эх сурвалж|Controls and credits
Дэлгэц дүүргэх|Full screen
Тойрог зам|Orbits
Нэрс|Labels
Бүх тойрог зам|All orbits
Дэлгэрэнгүй|Learn more
Сансарт буцах|Back to space
Дэлгэрэнгүй унших|Read more
Ойртуулах|Zoom in
Холдуулах|Zoom out
Харагдацыг сэргээх|Reset view
Урагш|Forward
Зүүн|Left
Хойш|Back
Баруун|Right
Тэнгэрийн эрхэс|Celestial bodies
Хаах|Close
Дүрслэлийг бэлдэж байна…|Preparing the scene…
Диаметр|Diameter
Дэлхийгээс зай|Distance from Earth
Нарнаас зай|Distance from Sun
Галактикийг тойрох|Galactic orbit
Дэлхийг тойрох|Orbit around Earth
Нарыг тойрох|Orbit around Sun
Гэрэл туулах хугацаа|Light travel time
Тэнхлэгээ эргэх|Rotation period
Камераас гадарга хүртэл|Distance to surface
Гадарга дээр очих|Go to the surface
Эргэн тойрноо харах|Look around
Чирж эргэн тойрноо харах|Drag to look around
Чирж эргүүлэх|Drag to rotate
WASD эсвэл сумтай товчоор хөдлөх|Move with WASD or arrow keys
Гүйлгэж ойртуулах|Scroll to zoom
Бодит панорам · 360°|Real panorama · 360°
Фотосфер · 3D загвар|Photosphere · 3D model
Агаар мандал · 3D загвар|Atmosphere · 3D model
Гадарга · 3D загвар|Surface · 3D model
Жезеро тогоо · NASA, Perseverance|Jezero Crater · NASA Perseverance
Креста нуур · Швейцар|Lake Cresta · Switzerland
. Зургийг багасгаж, WebP хэлбэрээр шахсан.|. Resized and compressed as WebP.
3D орчинд буцах|Back to 3D
Нарны титмийн бороо|Coronal rain on the Sun
Бодит бичлэг · NASA|NASA footage
Хөрсөн плазм соронзон орны шугам даган Нар руу бууж байна. Хэт ягаан туяаны дүрсийг өнгөөр ялгаж, хурдасгаж үзүүлэв.|Cooling plasma falls back toward the Sun along magnetic field lines. This time-lapse shows extreme ultraviolet observations in false color.
Бичлэгийг нээж чадсангүй. Доорх холбоосоор NASA-гийн эх бичлэгийг үзээрэй.|Video unavailable. Use the NASA link below to watch the original footage.
Нарны гадаргын зураг|Solar surface images
. Зургийн хэсгийг ашиглаж, өнгө болон хөдөлгөөнийг загварчилсан.|. Portions of the images were sampled for the simulation. Color and motion are illustrative.
Бодит зураг · 360°|Photo · 360°
Тоосон шуурга|Dust storm
Аянгатай шуурга|Lightning storm
Хүчтэй салхи|High winds
Асаалттай|On
Унтраалттай|Off
Тайван үе рүү буцах|Return to calm weather
Төвийн хар нүх рүү очих|Visit the central black hole
Сансрын торыг харах|Show the cosmic web
Үлдэгдэл цацраг · WMAP|Microwave background · WMAP
Үнэмлэхүй одны хэмжээ|Absolute magnitude
HYG 4.1 · Одны зайг каталогийн координатаас тооцов.|HYG 4.1 · Distance calculated from catalog coordinates.
Андромеда|Andromeda
Гурвалжин|Triangulum
Том Магелланы үүл|Large Magellanic Cloud
Жижиг Магелланы үүл|Small Magellanic Cloud
Бодегийн галактик|Bode’s Galaxy
Центавр A|Centaurus A
Барнардын галактик|Barnard’s Galaxy
Хөрш галактик|Nearby galaxy
Каталог|Catalog
Ойролцоох зай|Approximate distance
Сүүн замын төв · 3D загвар|Galactic center · 3D model
EHT дурангийн зураг  ↗|EHT image  ↗
Сүүн зам руу буцах|Back to the Milky Way
Дэлхийгээс ≈ 26 000 гэрлийн жил|≈ 26,000 light-years from Earth
EHT · Радио ажиглалт|EHT · Radio observation
Радиус  ·  46.5 тэрбум гэрлийн жил|Radius  ·  46.5 billion light-years
Удирдлага|Controls
Сансарт|In space
Гадарга дээр|On the surface
Цаг агаар|Weather
Ангарагийн тоос|Dust on Mars
Бархасбадийн аянга|Lightning on Jupiter
Санчирын аянга|Lightning on Saturn
Гаргуудын шуурга|Planetary storms
Сүүн зам ба сансрын гүн|The Milky Way and beyond
Дүрслэл ба эх сурвалж|Models and credits
Гаригийн зургууд, одод —|Planet textures and stars —
Галактикийн каталог —|Galaxy catalogs —
Үлдэгдэл цацраг —|Microwave background —
Сүүн замын зураг PIA10748|Milky Way illustration PIA10748
Ойрын оддын өгөгдөл — David Nash,|Nearby star data — David Nash,`
for(const line of phrases.split('\n')){
 const [mn,en]=line.split('|')
 words.set(mn,en)
}
for(const w of Object.values(weatherKinds))words.set(w+' харуулах','Show '+words.get(w).toLowerCase())
const paragraphs=[
 ['New Horizons хөлгийн','The New Horizons map does not fully cover the south pole. The missing terrain and color are simulated.'],
 ['Зайг сонгосон','Distances are approximate for the selected time. Periods use Earth units.'],
 ['Энэ аварга хар','This supermassive black hole has about four million times the mass of the Sun. Its gravity bends light from the hot gas around it.'],
 ['2017 онд олон','This image was reconstructed from radio telescope observations made in 2017 and published in 2022. Radiation from hot gas forms a bright ring around the dark center.'],
 ['3D горимд','The 3D model uses a nonrotating black hole and a thin disk of gas to show how gravity bends light. The real gas may have a different shape and color.'],
 ['Доод эгнээнээс','Select a destination from the bottom bar. Drag to rotate and scroll or pinch to zoom. Hold + or − to zoom continuously. The target button resets the view.'],
 ['Зүүн дээд талын','The logo shows the orbits. Zoom out to reach the Milky Way. Use the spiral button or the layers menu to jump between scales. Right-drag to pan or use WASD, Q and E to fly. Hold Shift to go faster. Select the date for the current time. Press Space to pause or resume.'],
 ['Холдох үед гариг','When a planet shrinks to one pixel, a thin arrow points to it. Select its name to fly there. Keep scrolling in to descend directly to the surface or cloud tops.'],
 ['Чирж эргэн тойрноо харна.','Drag to look around. Move with WASD or the arrow keys in 3D scenes. Earth opens a 360° panorama of Lake Cresta, Switzerland. Mars offers a photograph and a 3D landscape. Zoom all the way out, then scroll back once more to return to orbit. Press Esc to return immediately.'],
 ['Гаргийн нэрийн','Weather starts on each visit to the 3D view. Use the switch below the name to turn it off for that visit. Mars has blowing dust, Jupiter and Saturn have lightning inside their clouds, and Uranus and Neptune have strong winds. The effects and speeds are illustrative.'],
 ['Сүүн замын төвд','Select Sagittarius A* in the Milky Way to explore the black hole. Rotate the model or view the EHT image. Zoom farther out for nearby galaxies, the cosmic web and the observable universe. The Universe button takes you to the widest view.'],
 ['Гаригийн хэмжээ','Planets and orbital distances use the same scale. Positions use approximate orbital elements. The initial rotation angles, lighting and 3D terrain are illustrative. Clouds show simulated weather.'],
 ['. Хэмжээ, шахалт','. Size, compression, color and lighting have been adjusted. Missing areas on Pluto are simulated.'],
 ['— NASA/JPL-Caltech/MSSS/ASU.','— NASA/JPL-Caltech/MSSS/ASU. Jezero Crater, 21 February 2021.'],
 ['. Температурын','. Temperature differences appear in blue and red. The cosmic web is a model.'],
 ['— NASA/JPL-Caltech, R. Hurt.','— NASA/JPL-Caltech, R. Hurt. A 3D star distribution has been added.'],
 ['. 80 парсек','. Coordinates converted for stars within 80 parsecs. Original and adapted data are licensed under'],
 ['Мэдээлэл —','Facts from NASA Science. Positions use approximate orbital elements from JPL. Three.js · Manrope.']
]
const unitNames={'гэрлийн жил':'light-years','тэрбум':'billion','сая':'million','мянган':'thousand','км':'km','м':'m','өдөр':'days','жил':'years','ц':'h','мин':'min','сек':'s','(эсрэг)':'(retrograde)','(Дэлхийг)':'(around Earth)'}
function englishPhrase(text){
 const id=text.trim()
 let out=words.get(id)
 if(!out)out=paragraphs.find(([start])=>id.startsWith(start))?.[1]
 if(!out)out=id.replace(/^Харах зай/,'View distance').replace(/гэрлийн жил|\(эсрэг\)|\(Дэлхийг\)|[А-Яа-яӨөҮү]+/g,s=>unitNames[s]||s)
 return text.replace(id,out)
}
// Keep the original text nodes and handlers intact during a live switch.
const savedLabels=new WeakMap()
function localize(root,restore=false){
 if(!english&&!restore)return
 function sync(node,key,src,put){
  if(!src)return
  if(english){
   if(!/[А-Яа-яӨөҮү]/.test(src))return
   const dst=englishPhrase(src)
   if(src===dst)return
   let old=savedLabels.get(node)
   if(!old)savedLabels.set(node,old={})
   old[key]={src,dst}
   put(dst)
  }else{
   const old=savedLabels.get(node)?.[key]
   if(old&&src===old.dst)put(old.src)
  }
 }
 function walk(node){
  if(node.nodeType===3){sync(node,'text',node.data,v=>{node.data=v});return}
  if(node.nodeType!==1||node.tagName==='SCRIPT'||node.tagName==='STYLE'||node.id==='language')return
  for(const key of ['title','aria-label','alt'])if(node.hasAttribute(key))sync(node,key,node.getAttribute(key),v=>node.setAttribute(key,v))
  for(let n=node.firstChild;n;n=n.nextSibling)walk(n)
 }
 walk(root)
}
function setLanguage(en){
 english=en
 document.documentElement.lang=en?'en':'mn'
 document.title=en?'Space 3D':'Сансар 3D'
 const button=$('language')
 button.textContent=en?'MN':'EN'
 button.title=en?'Монгол хэлээр үзэх':'Switch to English'
 button.setAttribute('aria-label',button.title)
 localize(document.body,true)
 try{localStorage.setItem('solar.viewer.language',en?'en':'mn')}catch{}
}
$('language').onclick=()=>setLanguage(!english)





// controls.js
const sc=$('sc'),mk=$('mk'),keys=new Set(),ptr=new Map(),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let surface=null,panorama=false,wide=false,elapsed=0,last=performance.now(),lastUI=-1,phase=0,changeId=0
let zoomGoal=null,descent=null,carryUntil=0
const maxSurfaceFov=88
let fadingView=null,returnUntil=0
const mobile=()=>!(innerHeight<571&&innerWidth>innerHeight)&&(innerWidth<=850||innerWidth<=innerHeight)
const lookAt=b=>Math.atan2(-b.p[0],-b.p[2])+(b===sun?1.33:b.id==='saturn'?.54:b.id==='moon'?.69:1.01)
const pitchOf=b=>b.id==='saturn'?.13:b===sun?.05:b.id==='earth'?.23:-.16
const distance=b=>b.R*(b.id==='saturn'?(mobile()?7:6.25):b===sun?3.75:3.41)
function positions(){
 const T=(simMs/864e5+2440587.5-2451545)/36525
 sun.p=[0,0,0]
 for(const b of B)if(b.el)b.p=posOf(b,T)
 byId.moon.p=posOf(byId.moon,T).map((a,i)=>a+byId.earth.p[i])
 for(const b of B)if(b!==sun&&T!==b.orbT)buildOrbit(b,T)
}
positions()
function thumbnail(b){
 const el=b.btn.querySelector('canvas'),w=el.width=192,h=el.height=120,x=el.getContext('2d')
 const im=textures[b.id].image;if(!im)return
 const aux=document.createElement('canvas');aux.width=512;aux.height=256
 const ctx=aux.getContext('2d');ctx.drawImage(im,0,0,512,256)
 const p=ctx.getImageData(0,0,512,256).data,out=x.createImageData(w,h)
 const r=[51,29,39,42,30,36,50,36,41,41,27][b.T||0]
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const X=(i-96)/r,Y=(j-60)/r/(1-(b.fl||0)),sq=X*X+Y*Y,Z=Math.sqrt(Math.max(0,1-sq)),k=(j*w+i)*4
  let c=[0,0,0,0]
  if(sq<=1){
   const u=.5+(b.id==='earth'?.10:0)+Math.atan2(X,Z)/TAU,v=.5+Math.asin(Y)/Math.PI
   const o=(Math.floor(v*255)*512+Math.floor(u*511))*4
   const l=b===sun?1:Math.min(1.35,.11+1.24*Math.pow(Math.max(0,Z*.72-X*.58-Y*.38),.58))
   c=[p[o]*l,p[o+1]*l,p[o+2]*l,255]
   if(b.id==='pluto'&&v>.58){
    const t=ease(clamp((v-.58)/.068))
    for(let j=0;j<3;j++)c[j]=c[j]*(1-t)+[170,143,126][j]*l*t
   }
   if(b===sun)c=[255,105+p[o]*.33+p[o+1]*.34,17+p[o+1]*.24,255]
   if(b.id==='earth'){c[2]+=32+38*(1-Z);c[1]+=12}
  }
  if(b.id==='saturn'){
    const a=.36,A=X*Math.cos(a)-Y*Math.sin(a),D=X*Math.sin(a)+Y*Math.cos(a),R=Math.hypot(A,D*3.7)
    if(R>1.27&&R<2.44&&(sq>1||D>0)&&Math.abs(R-2.04)>.04){
     let l=.83+.14*Math.sin(40*R)
     c=[245*l,220*l,178*l,235]
    }
  }
  out.data.set(c,k)
 }
 x.putImageData(out,0,0)
 if(b===sun)el.style.filter='drop-shadow(0 0 7px #ff7b19b0)'
}
const start=simMs
// Keep the click target generous without inflating the apparent size of the body.
function namePin(el,text){
 el.innerHTML='<span></span><svg aria-hidden="true" viewBox="0 0 32 24"><path d="M31 1 4 21 M6.4 15.5 4 21 10 20.4"/></svg>'
 el.firstChild.textContent=text;el.setAttribute('aria-label',text)
}
function pointName(el,x,y,radius,rects,targets,enabled){
 const span=el.firstChild,svg=el.lastChild
 const small=radius<=.5
 el.classList.toggle('pin',small)
 el.style.transform='translate('+x+'px,'+y+'px)'
 el.classList.toggle('bare',!enabled)
 if(!enabled)return
 let labelWidth=(span.textContent.length*(mobile()?6.9:8.2)+7)
 const right=x<innerWidth*.62?1:-1,up=y<innerHeight*.49?-1:1
 const length=small?(mobile()?22:31):radius+7
 const dy=small?(mobile()?16:22):radius*.5+10
 const margin=mobile()?6:18
 for(const [sx,sy] of [[right,up],[-right,up],[right,-up],[-right,-up]]){
  const xx=x+sx*(length+4),yy=y+sy*dy,l=xx-(sx<0?labelWidth:0),r=l+labelWidth
  if(l<margin||r>innerWidth-margin||yy<58||yy>innerHeight-87)continue
  if(rects.some(t=>l<t.r+4&&r>t.l-4&&Math.abs(t.y-yy)<22))continue
  if(targets.some(t=>t.x>l-6&&t.x<r+6&&Math.abs(t.y-yy)<13))continue
  rects.push({l,r,y:yy})
  span.style.transform='translate('+((length+4)*sx)+'px,'+sy*dy+'px) translate('+(sx<0?'-100%':'0')+',-50%)'
  svg.style.transform='scale('+sx*(length/31)+','+(-sy)*(dy/22)+')'
  return
 }
 el.classList.add('bare')
}
B.forEach((b,i)=>{
 b.tiltG.rotation.order='YXZ';b.tiltG.rotation.y=lookAt(b);b.tiltG.rotation.z=b.tilt*D2R
 if(b.id==='saturn')b.tiltG.rotation.y+=.78
 if(b.id==='moon')b.tiltG.rotation.z=0
 const dv=new V(...dirOf(lookAt(b),pitchOf(b))).applyQuaternion(b.tiltG.quaternion.clone().invert())
 b.offset=Math.atan2(dv.x,dv.z)-Math.PI/2-([0,-10,22,66,0,-36,-36,0,0,-10,0][i])*D2R
 const bt=b.btn=document.createElement('button');bt.className='planet';bt.innerHTML='<canvas></canvas><span>'+b.n+'</span>';bt.title=b.n
 bt.onclick=()=>surface?visit(b):flyTo(b);sc.append(bt);pending[b.id].then(()=>thumbnail(b))
 const m=b.mk=document.createElement('button');m.className='m';m.style.setProperty('--c',b.c);namePin(m,b.n);m.onclick=()=>flyTo(b);mk.append(m)
})
dome.rotation.order='YXZ';dome.rotation.y=lookAt(byId.earth)-.52;dome.rotation.z=.61
function hint(){
 const label=surface?(panorama?'Эргэн тойрноо харах':'Чирж эргэн тойрноо харах'):'Чирж эргүүлэх'
 $('hint').innerHTML='<span>'+icon('move')+label+'</span><span>'+icon(surface&&!panorama?'up':'mouse')+(surface&&!panorama?'WASD эсвэл сумтай товчоор хөдлөх':'Гүйлгэж ойртуулах')+'</span>'
 localize($('hint'))
}
function setSel(b){
 cancelDescent()
 cam.target=null
 cruise=null
 sel=b;wide=!b;document.body.classList.toggle('wide',wide)
 $('info').hidden=!b||!!surface
 B.forEach(x=>{x.btn.classList.toggle('on',x===b);x.btn.setAttribute('aria-pressed',x===b)})
 if(!b)return
 sc.scrollTo({left:b.btn.offsetLeft-sc.offsetLeft-(sc.clientWidth-b.btn.offsetWidth)*.5,behavior:reduced?'instant':'smooth'})
 $('kind').textContent=typeOf(b)
 $('name').textContent=b.n
 $('name').className=b.n.length>11?'longer':b.n.length>7?'long':''
 $('intro').textContent=notes[b.id][1]
 $('land').innerHTML=icon(b===sun?'star':giant(b)?'air':b.id==='earth'?'photo':'land')+'Гадарга дээр очих'
 quick(b)
 localize($('info'))
}
function lockOn(b){
 anim=null;cam.focus=b;cam.pv=b.p.slice();cam.yaw=lookAt(b);cam.pitch=pitchOf(b);cam.dist=distance(b);setSel(b)
 fillFar(-1)
}
function flyTo(b){
 closeHole()
 changeId++;$('fade').style.opacity=0
 if(surface){leave(b);return}
 if(reduced||b===cam.focus){lockOn(b);return}
 let y=lookAt(b),dy=Math.atan2(Math.sin(y-cam.yaw),Math.cos(y-cam.yaw))
 let sep=len(sub(cam.pv,b.p))
 anim={b,from:cam.pv.slice(),d0:cam.dist,d1:distance(b),mid:Math.max(cam.dist,distance(b),sep*.82),y0:cam.yaw,dy,p0:cam.pitch,tp:pitchOf(b),t:0,dur:1.48}
 cam.focus=null;setSel(b)
}
function wideView(){
 jump(1)
}
function syncToggles(){
 $('tO').setAttribute('aria-pressed',showO);$('tL').setAttribute('aria-pressed',showL)
}
function setSpd(){
 $('spd').innerHTML=(paused?'Зогссон':SPD[spdI][1])+icon('down')
 $('play').innerHTML=icon(paused?'play':'pause');$('play').title=paused?'Үргэлжлүүлэх':'Түр зогсоох'
 $('play').setAttribute('aria-label',$('play').title)
 localize($('clock'))
 Array.from($('speeds').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===(paused?0:spdI)))
}
SPD.forEach(([,label],i)=>{let bt=document.createElement('button');bt.textContent=label;bt.onclick=()=>{paused=!i;if(i)spdI=i;setSpd();$('speeds').hidden=true};$('speeds').append(bt)})
$('now').onclick=()=>{simMs=Date.now();spdI=1;paused=false;setSpd()}
$('slow').onclick=()=>{spdI=Math.max(1,spdI-1);paused=false;setSpd()}
$('fast').onclick=()=>{spdI=Math.min(SPD.length-1,spdI+1);paused=false;setSpd()}
$('play').onclick=()=>{paused=!paused;setSpd()}
$('tO').onclick=()=>{orbG.visible=showO=!showO;syncToggles()}
$('tL').onclick=()=>{showL=!showL;syncToggles()}
$('overview').onclick=$('home').onclick=()=>{wideView();$('options').hidden=true}
$('spd').onclick=()=>$('speeds').hidden=!$('speeds').hidden
$('layers').onclick=()=>$('options').hidden=!$('options').hidden
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#layers,#options'))$('options').hidden=true
 if(!e.target.closest('#spd,#speeds'))$('speeds').hidden=true
})
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
function groundUI(){
 const b=surface
 fillFar(-1);$('starTags').hidden=true
 document.body.classList.toggle('land',!!b)
 for(const id of ['clock','layers','mk'])$(id).hidden=!!b
 $('ground').hidden=!b;$('walk').hidden=!b||panorama
 $('options').hidden=$('speeds').hidden=true
 if(b){
  $('viewtype').textContent=panorama?'Бодит панорам · 360°':b===sun?'Фотосфер · 3D загвар':giant(b)?'Агаар мандал · 3D загвар':'Гадарга · 3D загвар'
  $('location').innerHTML=b.n+icon('info')
  $('place').textContent=panorama?(b.id==='mars'?'Жезеро тогоо · NASA, Perseverance':'Креста нуур · Швейцар') : notes[b.id][4]
  $('solarCredit').hidden=b!==sun
  $('photo').hidden=b!==sun&&b.id!=='mars'
  weatherButton()
  $('photo').innerHTML=b===sun?icon('play')+'Бодит бичлэг · NASA':icon(panorama?'land':'photo')+(panorama?'3D орчинд буцах':'Бодит зураг · 360°')
  localize($('ground'))
 }
 hint()
}
function cancelDescent(){
 zoomGoal=null
 if(descent){descent=null;camera.zoom=1;camera.updateProjectionMatrix()}
}
function visit(b,photo=false,fromZoom=false){
 cancelDescent()
 if(b.id==='earth')photo=true
 cruise=null
 const id=++changeId
 keys.clear();ptr.clear();anim=null
 const dive=fromZoom&&!reduced
 if(dive){
  cam.target=null
  descent={id,b,t:0,from:cam.dist,enter:null}
 }else if(!reduced)$('fade').style.opacity=1
 const need=photo?[b.id+'P']:b===sun?['granules','sunspot']:giant(b)?['clouds']:['stone','rock','gravel','rockN','gravelN','cliff','cliffN',...(b.T===10?['snow','snowN']:[])]
 need.forEach(acquire)
 const enter=()=>{
  if(id!==changeId)return
  surface=b;panorama=photo
  weatherActive=!photo&&!!weatherKinds[b.id]
  resetLand();groundUI();setSel(b)
  if(fromZoom){
   carryUntil=performance.now()+450
   if(dive){site.swoop=1;site.startFov=landCam.fov}
  }
  requestAnimationFrame(()=>{if(id===changeId)$('fade').style.opacity=0})
 }
 Promise.all([...need.map(k=>pending[k]),new Promise(r=>setTimeout(r,reduced||dive?0:230))]).then(()=>{
  if(!dive)enter()
  else if(descent?.id===id)descent.enter=enter
 })
}
function approachSurface(dt){
 // Wait for the actual camera to approach, even when zoom began mid-flight.
 if(zoomGoal&&cam.focus===zoomGoal&&sel===zoomGoal&&!anim&&cam.dist<=sel.R*1.55)visit(sel,false,true)
 if(!descent)return
 if(descent.id!==changeId||cam.focus!==descent.b)return cancelDescent()
 const a=descent
 a.t=Math.min(1,a.t+dt/.54)
 const k=ease(a.t)
 cam.dist=a.from+(a.b.R*1.012-a.from)*k
 camera.zoom=1+1.55*k*k
}
// Capture in the render turn, before the WebGL drawing buffer is discarded.
function fadeCamera(outward){
 fadingView?.remove()
 const frame=document.createElement('canvas')
 frame.width=cv.width;frame.height=cv.height
 frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none'
 frame.getContext('2d').drawImage(cv,0,0)
 cv.after(frame)
 fadingView=frame
 const fade=frame.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:outward?'scale(.84)':'scale(1)'}],{duration:385,easing:'ease-out',fill:'forwards'})
 fade.onfinish=()=>{frame.remove();if(fadingView===frame)fadingView=null}
}
function handoff(){
 if(!descent?.enter||descent.t<1)return
 fadeCamera(false)
 descent.enter();renderLand(0)
}
function returnToOrbit(){
 const b=surface
 if(!reduced){
  renderLand(0)
  fadeCamera(true)
 }
 leave(b)
 // Ignore the remainder of this outward wheel burst, including trackpad inertia.
 returnUntil=performance.now()+(reduced?240:720)
 if(reduced)return
 const to=cam.dist
 cam.dist=b.R*1.08
 cruise={from:cam.dist,to,y:cam.yaw,p:cam.pitch,dy:0,pitch:cam.pitch,t:0,dur:.72}
}
function surfaceZoom(f,now){
 // The animated landing FOV can briefly exceed the normal zoom limit.
 if(site.swoop){site.swoop=0;landCam.fov=site.startFov}
 if(f>1&&landCam.fov>=maxSurfaceFov){
  // Require a further outward input after reaching the stop. Accumulate
  // small trackpad deltas without treating a stray pixel as a departure.
  if(!site.lastOut||now-site.lastOut>250)site.outward=0
  site.lastOut=now
  site.outward+=Math.log(f)
  if(site.outward>=.036)returnToOrbit()
  return
 }
 site.outward=0
 landCam.fov=clamp(landCam.fov*f,17,maxSurfaceFov)
 landCam.updateProjectionMatrix()
}
function leave(b){
 carryUntil=0
 changeId++;$('fade').style.opacity=0;surface=null;panorama=false;keys.clear();ptr.clear();freeLand();groundUI();lockOn(b)
}
$('return').onclick=()=>leave(sel)
const solarFilm=$('solarFilm'),rainVideo=$('rainVideo')
function showRain(){
 keys.clear();ptr.clear()
 if(!rainVideo.hasAttribute('src'))rainVideo.src=rainVideo.dataset.src
 $('filmError').hidden=true
 solarFilm.showModal()
 solarFilm.scrollTop=0
 rainVideo.currentTime=0
 rainVideo.play().catch(()=>{if(rainVideo.error)$('filmError').hidden=false})
}
rainVideo.onerror=()=>{$('filmError').hidden=false}
$('exitFilm').onclick=()=>solarFilm.close()
solarFilm.onclick=e=>{
 if(e.target!==solarFilm)return
 const r=solarFilm.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)solarFilm.close()
}
solarFilm.onclose=()=>{rainVideo.pause();keys.clear()}
$('photo').onclick=()=>surface===sun?showRain():visit(sel,!panorama)
$('land').onclick=()=>visit(sel)
$('reset').onclick=()=>holeMode?openHole():surface?resetLand():level>=0?jump(level):sel?lockOn(sel):wideView()
function zoom(f){
 if(!Number.isFinite(f)||f<=0||f===1)return
 if(holeMode){holeDistance=clamp(holeDistance*f,6,65);return}
 if(descent){
  if(f<=1)return
  cancelDescent()
 }
 const now=performance.now()
 if(surface){
  if(f<1&&now<carryUntil)return
  carryUntil=0
  return surfaceZoom(f,now)
 }
 if(f>1&&now<returnUntil)return
 returnUntil=0
 cruise=null
 // Wheel, pinch, on-screen controls and keyboard use the same approach.
 zoomGoal=f<1?sel:null
 if(!anim&&!cam.focus&&sel)refocus(sel)
 if(anim){
  anim.d1=clamp(anim.d1*f,minDist(anim.b),4e10)
  return
 }
 const prev=cam.target??cam.dist
 cam.target=clamp(prev*Math.pow(f,prev>AU*10?2.40:prev>AU*.002?1.77:1.08),cam.focus?minDist(cam.focus):.4,MAXDIST)
}
function updateZoom(dt){
 if(cam.target==null)return
 const prev=cam.dist
 const span=Math.log(cam.target/prev)
 const adjust=clamp(span*(1-Math.exp(-dt*17)),-dt*10,dt*10)
 if(reduced||Math.abs(span)<.0005){cam.dist=cam.target;cam.target=null}
 else cam.dist=prev*Math.exp(adjust)
 if(cam.dist>AU*1.4&&cam.dist<AU*110&&cam.dist>prev){
  cam.pitch+=(.7-cam.pitch)*clamp(Math.log(cam.dist/prev)*.44)
 }
 if(cam.dist>LY*1500&&cam.dist>prev){
  cam.pitch+=(1.05-cam.pitch)*clamp(Math.log(cam.dist/prev)*.46)
 }
 if(cam.focus===sun&&!sel&&cam.dist<AU*.16)setSel(sun)
}
for(const id of ['plus','minus']){
 const bt=$(id),factor=id==='plus'?.78:1/.78
 let timer=null,repeat=null,held=false
 const stop=()=>{clearTimeout(timer);clearInterval(repeat);bt.classList.remove('held')}
 bt.onpointerdown=e=>{
  stop();held=false;bt.setPointerCapture(e.pointerId)
  const startView=surface
  timer=setTimeout(()=>{
   held=true;bt.classList.add('held')
   repeat=setInterval(()=>{
    if(surface!==startView){stop();return}
    zoom(Math.pow(factor,surface ? .27 : .75))
   },46)
  },300)
 }
 bt.onclick=e=>{if(!held||e.detail===0)zoom(factor);held=false}
 bt.onpointerup=bt.onpointercancel=bt.onlostpointercapture=stop
 bt.oncontextmenu=e=>e.preventDefault()
 addEventListener('blur',stop)
}
addEventListener('wheel',e=>{
 if(solarFilm.open||$('modal').open||e.target.closest('#options,#speeds')||!e.deltaY)return
 // Let horizontal trackpad and Shift+wheel gestures scroll the planet strip.
 if(e.target.closest('#sc')&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)))return
 const rate=e.deltaMode===2 ? .55 : e.deltaMode===1 ? .04 : e.ctrlKey ? .006 : .0012
 e.preventDefault();zoom(Math.exp(clamp(e.deltaY*rate,-.6,.6)))
},{passive:false})
cv.oncontextmenu=e=>e.preventDefault()
function pan(dx,dy){
 if(holeMode){cam.yaw-=dx*.005;cam.pitch=clamp(cam.pitch+dy*.005,-1.5,1.5);return}
 cam.target=null;detach(true);anim=null
 const k=cam.dist*2*Math.tan(camera.fov*D2R/2)/innerHeight
 const r=new V(1,0,0).applyQuaternion(camera.quaternion).multiplyScalar(-dx*k)
 r.addScaledVector(new V(0,1,0).applyQuaternion(camera.quaternion),dy*k)
 cam.pv=cam.pv.map((v,i)=>v+r.getComponent(i))
}
cv.onpointerdown=e=>{
 cruise=null
 if(anim)lockOn(anim.b)
 cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey})
}
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>ptr.delete(e.pointerId)
cv.onpointermove=e=>{
 const p=ptr.get(e.pointerId);if(!p)return
 let dx=e.clientX-p.x,dy=e.clientY-p.y
 if(ptr.size===2){
  let a=Array.from(ptr.values()).find(x=>x!==p),d=Math.hypot(a.x-p.x,a.y-p.y),dd=Math.hypot(a.x-e.clientX,a.y-e.clientY)
  if(d>5&&dd>5)zoom(d/dd)
  if(!surface&&Math.abs(dd-d)<.3*Math.hypot(dx,dy)&&!cam.focus)pan(dx/2,dy/2)
 }else if(surface){
  const k=landCam.fov*D2R/innerHeight
  groundYaw+=dx*k;groundPitch=clamp(groundPitch+dy*k,panorama&&surface.id==='mars'?-.98:-1.48,panorama&&surface.id==='mars'?.05:1.48)
 }else if(p.pan)pan(dx,dy)
 else {cam.yaw-=dx*.005;cam.pitch=clamp(cam.pitch+dy*.005,-1.55,1.55)}
 p.x=e.clientX;p.y=e.clientY
}
addEventListener('keydown',e=>{
 if(solarFilm.open||$('modal').open||e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.code.replace('Key','').toLowerCase()
 if(k==='escape'){
  if(!$('options').hidden||!$('speeds').hidden){$('options').hidden=$('speeds').hidden=true;return}
  if(holeMode)jump(4);else if(surface)leave(sel);else{anim=null;detach(true)}
 }
 if(k==='space'&&!surface&&!e.repeat){e.preventDefault();$('play').click()}
 if(e.key==='+'||e.key==='=')zoom(.82);if(e.key==='-')zoom(1.22)
 if(k.startsWith('arrow'))e.preventDefault()
 keys.add(k)
})
addEventListener('keyup',e=>keys.delete(e.code.replace('Key','').toLowerCase()))
addEventListener('blur',()=>{ptr.clear();keys.clear()})
document.querySelectorAll('#walk button').forEach(bt=>{
 bt.onpointerdown=e=>{bt.setPointerCapture(e.pointerId);keys.add(bt.dataset.dir);bt.classList.add('held')}
 bt.onlostpointercapture=bt.onpointerup=bt.onpointercancel=()=>{keys.delete(bt.dataset.dir);bt.classList.remove('held')}
 bt.oncontextmenu=e=>e.preventDefault()
})
function motion(){
 const d=(k,a)=>+(keys.has(k)||keys.has(a))
 return [d('d','arrowright')-d('a','arrowleft'),d('e','e')-d('q','q'),d('s','arrowdown')-d('w','arrowup'),keys.has('shiftleft')||keys.has('shiftright')]
}
function flight(dt){
 moveScale(dt)
 updateZoom(dt)
 approachSurface(dt)
 const [x,y,z,fast]=motion()
 if(x||y||z){
  cam.target=null;detach(true);anim=null
  const delta=new V(x,0,z).applyQuaternion(camera.quaternion);delta.y+=y
  delta.normalize().multiplyScalar(Math.max(12,nearest(cam.pos)[0])*(fast?3.8:.82)*dt)
  cam.pv=cam.pv.map((v,i)=>v+delta.getComponent(i))
 }
 if(anim){
  const a=anim,b=a.b,t=clamp(a.t+=dt/a.dur)
  const mid=Math.log(a.mid),lo=Math.log(a.d0),hi=Math.log(a.d1)
  const f=t<.5?Math.pow(t*2,1.6):1-Math.pow((1-t)*2,1.6)
  cam.dist=Math.exp(t<.5?lo+(mid-lo)*ease(f):mid+(hi-mid)*ease(f))
  const s=a.look?ease(t):ease(clamp((t-.32)/.36))
  cam.pv=a.from.map((v,i)=>v+(b.p[i]-v)*s)
  cam.yaw=a.y0+a.dy*ease(t);cam.pitch=a.p0+(a.tp-a.p0)*ease(t)
  if(t>=1){cam.focus=b;anim=null}
 }
 if(cam.focus)cam.pv=cam.focus.p.slice()
 const dir=dirOf(cam.yaw,cam.pitch)
 cam.pos=cam.pv.map((v,i)=>v+dir[i]*cam.dist)
 for(const b of B){
  const v=sub(cam.pos,b.p),d=len(v)
  if(d<b.R*1.01)cam.pos=b.p.map((p,i)=>p+(d?v[i]/d:dir[i])*b.R*1.01)
 }
 camera.lookAt(-dir[0],-dir[1],-dir[2]);bgCam.quaternion.copy(camera.quaternion)
}
function layout(){
 const w=innerWidth,h=innerHeight,m=mobile(),small=h<=570&&w>h
 const k=m?Math.min(w*.98,Math.max(h*.49,h-412)):Math.min(h*(small?.87:1),w*.79)
 const fov=2*Math.atan(Math.tan(25*D2R)*h/k)/D2R
 const ox=m?0:-Math.min(w*.122,h*.24),oy=m?h*(h<700?.176:.15):h*.04
 for(const c of [camera,bgCam]){
  c.fov=fov;c.aspect=w/h;c.setViewOffset(w,h,ox,oy,w,h);c.updateProjectionMatrix()
 }
}
function resize(){R3.setSize(innerWidth,innerHeight,false);landCam.aspect=innerWidth/innerHeight;landCam.updateProjectionMatrix();layout()}
addEventListener('resize',resize)
function drawSpace(){
 farEffects()
 layout()
 const cp=cam.pos,dist=len(cp),h=(simMs-start)/36e5
 const f=innerHeight/(2*Math.tan(camera.fov*D2R/2))
 const forward=camera.getWorldDirection(new V())
 for(const b of B){
  b.grp.position.fromArray(sub(b.p,cp));const d=b.grp.position.length()
  const depth=b.grp.position.dot(forward)
  b.pr=b.R*f/Math.max(1,depth)
  b.grp.visible=b.pr>.5&&depth>-b.R
  b.U.lightDir.value.fromArray(b.p).negate().normalize()
  b.U.time.value=elapsed;b.U.axis.value.set(0,1,0).applyQuaternion(b.tiltG.quaternion)
  b.spin.rotation.y=b.offset+TAU*(h/b.rot%1)
  if(b.parent){
   const v=new V(...sub(byId.earth.p,b.p)).applyQuaternion(b.tiltG.quaternion.clone().invert())
   b.spin.rotation.y=Math.atan2(v.x,v.z)-Math.PI/2
  }
  if(b.id==='earth')b.U.cloudOffset.value=(h/720)%1
  if(b.orb){
   const parent=b.parent?byId.earth:sun
   orbitAt(b,parent.grp.position)
   const fade=clamp((cam.dist/b.orbA-.001)/.019)*clamp((cam.dist/(cam.focus?.R||1)-12)/60)
   b.orb.visible=fade>.02
   b.orb.material.opacity=(b===sel?.73:.42)*fade
  }
 }
 halo.quaternion.copy(camera.quaternion)
 const s=Math.max(4.2*sun.R,dist*.058)
 halo.scale.setScalar(s);halo.material.uniforms.r.value=sun.R/s;halo.material.uniforms.t.value=elapsed
 R3.clear();R3.render(bg,bgCam);R3.clearDepth();if(cam.dist<AU*2000)R3.render(scene,camera)
 deepRender()
 const placed=[],names=[],w=innerWidth,H=innerHeight
 for(const id of PRIO){
  const b=byId[id],m=b.mk,v=b.grp.position
  let ok=cam.dist<AU*900&&b.pr<50&&(!cam.focus||cam.dist/cam.focus.R>13)&&!anim&&v.dot(forward)>0
  if(ok){
   const u=v.clone().project(camera),x=(u.x+1)*w*.5,y=(1-u.y)*H*.5
   if(y<55||y>H-77||x<-8||x>w+5)ok=false
   if(ok){
    const crowded=placed.some(q=>Math.hypot(x-q.x,y-q.y)<Math.max(11,q.b.pr+2))
    placed.push({x,y,b,crowded})
    const km=fmtKm(v.length()-b.R)
    m.title=english?englishBodies[b.id][0]+' · '+englishPhrase(km):b.n+' · '+km
   }
  }
  m.style.display=ok?'block':'none'
 }
 for(const {x,y,b,crowded} of placed)pointName(b.mk,x,y,b.pr,names,placed,showL&&!crowded)
 if(Math.floor(simMs/60000)!==lastUI){
  lastUI=Math.floor(simMs/60000)
  const d=new Date(simMs)
  $('date').textContent=d.getFullYear()+'.'+pad(d.getMonth()+1)+'.'+pad(d.getDate())+'  '+pad(d.getHours())+':'+pad(d.getMinutes())
  if(sel)quick(sel)
 }
}
function frame(now){
 const dt=clamp((now-last)/1000,0,.1);last=now
 if(solarFilm.open){requestAnimationFrame(frame);return}
 if(!paused||surface)elapsed+=dt
 if(holeMode)drawHole()
 else if(surface)renderLand(dt)
 else{
  if(!paused)simMs+=dt*SPD[spdI][0]*1000
  positions();flight(dt);drawSpace();handoff()
 }
 requestAnimationFrame(frame)
}
lockOn(byId.earth);resize();setSpd();syncToggles();hint();setLanguage(english)
window.__solar={B,cam,byId,flyTo,detach,get anim(){return anim},setSpeed:i=>{spdI=i;setSpd()},get surface(){return surface?.id},get eye(){return landCam.position},lockOn}
Promise.all(Object.values(pending)).then(()=>{
 last=performance.now();frame(last);$('load').hidden=true
})



})();