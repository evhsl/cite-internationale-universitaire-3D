/* ---------- Matières : chaque tuile couvre 2 travées × 2 étages ---------- */
const NIGHT={value:0},cache={};
const hex=c=>{const n=parseInt(c.slice(1,7),16);return[n>>16,n>>8&255,n&255]};
const tint=(c,k)=>`rgb(${hex(c).map(v=>Math.max(0,Math.min(255,v*k|0))).join()})`;
const cvs=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function tex(c,srgb){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
/* Détails réels (Poly Haven, CC0) : multiplient la teinte de chaque maison, 1/2,5 = neutre. Chargés après l’affichage. */
const DT={brique:2,ocre:2,claire:2,pierre:2,moellon:2.4,enduit:2.6,beton:4,ardoise:2.6,tuile:2,herbe:2.6,gravier:2,asphalte:2.1},px1=(r,g,b)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t},N0=px1(161,161,161),N1=px1(128,128,255);
for(const k in DT)DT[k]={s:DT[k],a:{value:N0},n:{value:N1}};
const loadDT=()=>Promise.all(Object.entries(DT).flatMap(([k,d])=>[['a',''],['n','_n']].map(([q,x])=>new T.TextureLoader().loadAsync('tex/'+k+x+'.jpg').then(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;d[q].value=t},()=>0))));
const DGL='vec3 dN(vec3 N,vec2 u,vec3 m,float f){vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 a=dFdx(u),b=dFdy(u);vec3 p=cross(q1,N),q=cross(N,q0);vec3 t=p*a.x+q*b.x,w=p*a.y+q*b.y;float d=max(dot(t,t),dot(w,w));float k=d==0.?0.:inversesqrt(d)*f;return normalize(t*(m.x*k)+w*(m.y*k)+N*m.z);}\n';
const pickD=s=>{if(s.d)return s.d;const[r,g,b]=hex(s.c),x=Math.max(r,g,b);if(s.m==='brick')return(x-Math.min(r,g,b))/x<.24?'claire':g/r>.69?'ocre':'brique';return{stone:'pierre',concrete:'beton',rubble:0}[s.m]??'enduit'};
/* g : couleur. k : rouge = relief, vert = rugosité, bleu = vitre */
function ground0(g,k,S,m,c,D){
  g.fillStyle=c;g.fillRect(0,0,S,S);k.fillStyle='rgb(150,225,0)';k.fillRect(0,0,S,S);
  if(m==='brick'&&!D){g.fillStyle=tint(c,1.22);g.fillRect(0,0,S,S);k.fillStyle='rgb(128,235,0)';k.fillRect(0,0,S,S);
    const h=8,w=S/22;for(let j=0;j<S/h;j++)for(let i=-1;i<23;i++){const x=i*w+(j%2)*w/2;g.fillStyle=tint(c,.78+rnd()*.34);g.fillRect(x+.7,j*h+.7,w-1.4,h-1.5);k.fillStyle=`rgb(${148+rnd()*16|0},225,0)`;k.fillRect(x+.7,j*h+.7,w-1.4,h-1.5)}}
  if(m==='stone'&&!D){const h=S/12;for(let j=0;j<12;j++)for(let i=-1;i<5;i++){const w=S/4,x=i*w+(j%2)*w/2;g.fillStyle=tint(c,.93+rnd()*.11);g.fillRect(x,j*h,w,h);g.fillStyle='#0002';g.fillRect(x,j*h,w,1.4);g.fillRect(x,j*h,1.4,h);k.fillStyle='rgb(132,230,0)';k.fillRect(x,j*h,w,2);k.fillRect(x,j*h,2,h)}}
  if(m==='panel'){for(let j=0;j<2;j++)for(let i=0;i<4;i++){g.fillStyle=tint(c,.96+rnd()*.07);g.fillRect(i*S/4,j*S/2,S/4,S/2);g.fillStyle='#0003';g.fillRect(i*S/4,j*S/2,1.5,S/2);g.fillRect(i*S/4,j*S/2,S/4,1.5);k.fillStyle='rgb(150,150,0)';k.fillRect(i*S/4,j*S/2,S/4,S/2);k.fillStyle='rgb(120,200,0)';k.fillRect(i*S/4,j*S/2,2,S/2);k.fillRect(i*S/4,j*S/2,S/4,2)}}
  if(m==='patch'){for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=tint(['#dccbb5','#c4a595','#e4d8c4','#cfb7a5'][(i*5+j*3+(rnd()*3|0))%4],.97+rnd()*.06);g.fillRect(i*S/8,j*S/8,S/8,S/8);g.fillStyle='#0002';g.fillRect(i*S/8,j*S/8,1.5,S/8);g.fillRect(i*S/8,j*S/8,S/8,1.5)}}
  if(m==='rubble'){g.fillStyle=tint(c,.5);g.fillRect(0,0,S,S);k.fillStyle='rgb(90,240,0)';k.fillRect(0,0,S,S);for(let i=0;i<620;i++){const x=rnd()*S,y=rnd()*S,r=8+rnd()*13,q=.7+rnd()*.5;for(const X of[x-S,x,x+S])for(const Y of[y-S,y,y+S]){if(X<-30||Y<-30||X>S+30||Y>S+30)continue;g.fillStyle=tint(c,q);g.beginPath();g.ellipse(X,Y,r,r*.62,i,0,7);g.fill();g.strokeStyle='#0005';g.lineWidth=1.5;g.stroke();k.fillStyle='rgb(170,235,0)';k.beginPath();k.ellipse(X,Y,r*.8,r*.5,i,0,7);k.fill()}}}
  // Patine
  for(let i=0;i<900;i++){g.fillStyle=rnd()>.5?'#0000000a':'#ffffff0b';const s=2+rnd()*14;g.fillRect(rnd()*S,rnd()*S,s,s*(m==='concrete'?.3:1.6))}
  if(m==='concrete')for(let j=0;j<S;j+=S/16){g.fillStyle='#00000012';g.fillRect(0,j,S,1.5);k.fillStyle='rgb(140,230,0)';k.fillRect(0,j,S,1.5)}
}
function win1(g,k,x,y,w,h,o){
  const f=o.f||'#f4f2ec',t=o.t,gl=o.g||'#34434f';
  if(t){const b=o.tw||10;g.fillStyle=t;g.fillRect(x-b,y-b,w+2*b,h+2*b);if(o.q){for(let j=0;j<h/26;j++)if(j%2)g.fillRect(x-b-9,y-b+j*26,w+2*b+18,26)}g.fillStyle='#0002';g.fillRect(x-b,y+h+b,w+2*b,3);k.fillStyle='rgb(185,215,0)';k.fillRect(x-b,y-b,w+2*b,h+2*b)}
  if(o.sill!==0){g.fillStyle='#fff7';g.fillRect(x-6,y+h,w+12,6);g.fillStyle='#0004';g.fillRect(x-6,y+h+6,w+12,5);k.fillStyle='rgb(215,215,0)';k.fillRect(x-6,y+h,w+12,6)}
  const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,tint(gl,.62));q.addColorStop(.35,tint(gl,1.05));q.addColorStop(1,tint(gl,1.35));g.fillStyle=q;g.fillRect(x,y,w,h);k.fillStyle='rgb(70,38,255)';k.fillRect(x,y,w,h);
  g.fillStyle=f;k.fillStyle='rgb(110,140,0)';const L=(a,b,c,d)=>{g.fillRect(a,b,c,d);k.fillRect(a,b,c,d)},e=5;
  L(x,y,e,h);L(x+w-e,y,e,h);L(x,y,w,e);L(x,y+h-e,w,e);
  for(let i=1;i<(o.v||2);i++)L(x+w*i/(o.v||2)-3,y,6,h);for(let i=1;i<(o.h||1);i++)L(x,y+h*i/o.h-1.5,w,3);
  g.fillStyle='#0008';g.fillRect(x,y,w,7);g.fillStyle='#0003';g.fillRect(x,y+7,w,6);g.fillRect(x,y,6,h);
}
const COLS=['#e6b422','#2e8b57','#2b63ad','#d8d3c6','#c0392b'];
function facade(win,s){
  const key=win+JSON.stringify(s);if(cache[key])return cache[key];
  const S=512,B=256,[c,g]=cvs(S),[d,k]=cvs(S);const D=pickD(s);ground0(g,k,S,s.m||'plaster',s.c,D);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const X=i*B,Y=j*B,W=(x,y,w,h,o)=>win1(g,k,X+x,Y+y,w,h,{...s,...o}),R1=(x,y,w,h,c1,kk)=>{g.fillStyle=c1;g.fillRect(X+x,Y+y,w,h);if(kk){k.fillStyle=kk;k.fillRect(X+x,Y+y,w,h)}};
    if(win==='tall')W(84,54,88,156,{h:4});
    if(win==='win')W(80,68,96,122,{h:3});
    if(win==='sq')W(74,78,108,104,{});
    if(win==='scat'){W([54,150,96,30][i*2+j],[70,96,60,104][i*2+j],70,84,{v:1});g.strokeStyle='#0000001f';g.lineWidth=2;g.beginPath();g.moveTo(X,Y);g.lineTo(X+B,Y+B*.45);g.lineTo(X,Y+B);g.stroke()}
    if(win==='fen'){W(0,0,256,256,{v:2,h:3,sill:0,t:0})}
    if(win==='hope'){const F='#38474c',L=(a,b,c,d)=>{g.fillStyle=F;g.fillRect(X+a,Y+b,c,d);k.fillStyle='rgb(120,110,0)';k.fillRect(X+a,Y+b,c,d)},q=g.createLinearGradient(0,Y,0,Y+B);q.addColorStop(0,'#2a363e');q.addColorStop(1,'#56707e');g.fillStyle=q;g.fillRect(X,Y,B,B);k.fillStyle='rgb(70,40,255)';k.fillRect(X,Y,B,B);for(let a=0;a<2;a++)for(let b=0;b<4;b++){g.fillStyle=rnd()>.5?'#ffffff12':'#00000016';g.fillRect(X+a*128,Y+b*64,128,64)}L(0,0,16,B);L(B-16,0,16,B);L(0,0,B,11);L(0,B-11,B,11);L(123,0,10,B);for(let b=1;b<4;b++)L(0,b*64-3,B,6)}
    if(win==='small')W(90,90,72,72,{v:1});
    if(win==='duo'){W(22,72,212,104,{v:4})}
    if(win==='cross'){W(66,60,124,136,{v:3,h:2})}
    if(win==='band'){R1(0,66,256,8,'#0003');W(0,72,256,106,{v:4,sill:0,t:0});R1(0,178,256,7,'#fff6','rgb(200,215,0)');R1(0,185,256,5,'#0003')}
    if(win==='strip'){W(98,0,60,256,{v:2,h:2,sill:0,t:0})}
    if(win==='slot'){W(112,40,34,176,{v:1,sill:0})}
    if(win==='glass'){W(0,0,256,256,{v:3,h:2,sill:0,t:0});R1(0,0,256,12,s.f||'#dfe3e3','rgb(190,120,0)')}
    if(win==='arch'){const o=s,x=X+74,w=108,y=Y+36,h=190,p=q=>{q.beginPath();q.arc(x+w/2,y+w/2,w/2,Math.PI,0);q.lineTo(x+w,y+h);q.lineTo(x,y+h);q.closePath()};
      g.lineWidth=18;g.strokeStyle=o.t||tint(s.c,1.12);p(g);g.stroke();k.lineWidth=18;k.strokeStyle='rgb(190,215,0)';p(k);k.stroke();g.fillStyle=tint(o.g||'#34434f',1);p(g);g.fill();k.fillStyle='rgb(70,40,255)';p(k);k.fill();g.fillStyle=k.fillStyle=0;g.fillStyle=o.f||'#efece2';k.fillStyle='rgb(110,140,0)';for(const q of[g,k]){q.fillRect(x+w/2-3,y,6,h);q.fillRect(x,y+w/2,w,5);q.fillRect(x,y+h*.68,w,5)}g.save();p(g);g.clip();g.fillStyle='#0006';g.fillRect(x,y,w,12);g.fillRect(x,y,9,h);g.restore()}
    if(win==='avi'){R1(0,0,256,256,'#cfc7b2','rgb(150,120,0)');for(let q=0;q<4;q++){const b=.86+rnd()*.24;R1(q*64+3,10,58,236,tint('#c6bda6',b),`rgb(${140+q*8},90,${q%2?120:0})`);R1(q*64,0,4,256,'#4c463c','rgb(200,140,0)')}R1(0,0,256,11,'#5a5347','rgb(210,140,0)')}
    if(win==='louv'){W(0,0,256,256,{v:2,h:1,sill:0,t:0,g:'#5a6a72'});for(let q=0;q<9;q++){R1(0,q*28.4,256,11,'#f1f1ee','rgb(220,170,0)');R1(0,q*28.4+11,256,5,'#0006')}}
    if(win==='log'){R1(0,0,256,256,'#6d6a62','rgb(60,230,0)');W(30,40,196,130,{v:3,sill:0,t:0});R1(0,0,30,256,COLS[(i*2+j)%3],'rgb(130,225,0)');R1(226,0,30,256,COLS[(i+j*2+1)%4],'rgb(130,225,0)');R1(0,0,256,40,'#0006');R1(0,170,256,86,'#b5b0a4','rgb(215,230,0)');for(let q=0;q<5;q++)R1(24+q*45,186,28,46,'#55524c');R1(0,0,256,14,'#c4bfb3','rgb(225,230,0)')}
    if(win==='inde'){R1(0,0,256,256,'#7a4433','rgb(90,225,0)');W(124,30,120,170,{v:2,sill:0,t:0});R1(0,0,256,26,'#e9e6dc','rgb(220,220,0)');R1(0,0,18,256,'#e9e6dc','rgb(220,220,0)');R1(24,128,112,104,'#8c9b7c','rgb(245,220,0)');R1(24,232,112,10,'#0006')}
    if(win==='lib'){R1(0,0,256,256,'#b7b4aa','rgb(150,225,0)');W(16,56,140,96,{v:2,sill:0,t:0});R1(160,56,46,146,j^i?'#9d3a2e':'#b04a3a','rgb(110,200,0)');W(206,56,40,146,{v:1,sill:0,t:0});R1(0,0,256,20,'#cfccc2','rgb(215,220,0)');R1(0,20,256,8,'#0004')}
    if(win==='khat'){R1(0,0,256,256,'#24262b','rgb(50,120,0)');W(150,120,60,80,{v:1,sill:0,t:0});}
    if(win==='gold'){for(let q=0;q<2;q++)for(let r=0;r<2;r++){const x=q*128,y=r*128;R1(x,y,128,128,'#c79a3c','rgb(140,85,0)');for(const[h,ox,oy]of[[g,64,8]]){h.fillStyle='#9d7424';h.beginPath();h.moveTo(X+x+64,Y+y+8);h.bezierCurveTo(X+x+112,Y+y+14,X+x+118,Y+y+62,X+x+92,Y+y+74);h.lineTo(X+x+92,Y+y+86);h.lineTo(X+x+76,Y+y+86);h.lineTo(X+x+76,Y+y+120);h.lineTo(X+x+52,Y+y+120);h.lineTo(X+x+52,Y+y+86);h.lineTo(X+x+36,Y+y+86);h.lineTo(X+x+36,Y+y+74);h.bezierCurveTo(X+x+10,Y+y+62,X+x+16,Y+y+14,X+x+64,Y+y+8);h.fill();h.strokeStyle='#e2bd62';h.lineWidth=2;h.stroke();h.strokeStyle='#7d5b1c55';h.lineWidth=1;h.strokeRect(X+x,Y+y,128,128)}}}
    if(win==='franco'){const o=[[22,0],[44,1],[10,0],[56,1]][i*2+j][0];R1(0,196,256,5,'#0005','rgb(60,230,0)');R1(0,64,256,3,'#0003');R1(0,196-60,256,60,'#ffffff14');W(o,76,74,104,{v:1,t:0,sill:0});R1(o+74,72,26,112,'#b87a42','rgb(190,170,0)');W(o+100,76,74,104,{v:1,t:0,sill:0});R1(o,72,174,5,'#b87a42');R1(o,180,174,5,'#b87a42')}
    if(win==='jvd'){W(0,0,256,256,{v:3,h:1,sill:0,t:0,g:'#5f93b5',f:'#cfd8db'});for(let q=0;q<3;q++)if(rnd()>.45){R1(q*85+8,26,70,220,['#a33b3b','#2f5f96','#d9cfc0','#3d4f63'][rnd()*4|0]+'99')}R1(0,0,256,16,'#d6dcdd','rgb(215,110,0)')}
    if(win==='brise'){W(150,40,90,176,{v:1,sill:0,t:0});for(let q=0;q<7;q++)for(let r=0;r<13;r++)R1(16+q*18+(r%2)*9,34+r*15,9,8,'#4d474f','rgb(60,230,0)');R1(0,0,256,18,'#d8d4d6','rgb(230,220,0)');R1(0,18,256,9,'#0005')}
    if(win==='glyph'){for(let q=0;q<16;q++){g.fillStyle='#8a6b4066';g.fillRect(X+(q%4)*64+18+rnd()*20,Y+(q>>2)*64+18,6+rnd()*18,5);g.fillRect(X+(q%4)*64+24,Y+(q>>2)*64+26,5,8+rnd()*16)}}
    if(win==='wood'){for(let q=0;q<16;q++){R1(q*16,0,11,256,tint('#b5763d',.8+rnd()*.35),'rgb(200,200,0)');R1(q*16+11,0,5,256,'#3a2a1c','rgb(60,220,0)')}}
  }
  if(win==='khat'){for(const q of[g,k]){q.lineCap='butt'}for(let i=0;i<70;i++){const x=rnd()*S,y=rnd()*S,r=26+rnd()*30,a=rnd()*6,b=a+1.6+rnd()*2.6,st=rnd()>.45;for(const X of[x-S,x,x+S])for(const Y of[y-S,y,y+S]){if(X<-70||Y<-70||X>S+70||Y>S+70)continue;for(const[q,c1]of[[g,tint('#c6cad0',.8+((i*37)%30)/100)],[k,'rgb(235,170,0)']]){q.strokeStyle=c1;q.lineWidth=15;q.beginPath();if(st){q.moveTo(X,Y);q.lineTo(X+Math.cos(a)*r*1.5,Y+Math.sin(a)*r*1.5)}else q.arc(X,Y,r,a,b);q.stroke()}}}}
  const t=tex(d);const mat=new T.MeshStandardMaterial({map:tex(c,1),roughnessMap:t,bumpMap:t,bumpScale:.09,roughness:1,side:s.ds?T.DoubleSide:T.FrontSide,envMapIntensity:.8});
  mat.userData={win,s};return cache[key]=patch(mat,win==='hope'?2:true,D&&{n:D,u:6.8,v:6.2,m:1,k:s.m==='brick'||s.m==='stone'?1:D==='beton'?.8:.45});
}
/* Nuit, rideaux et pied de mur assombri, calculés par fenêtre dans le shader */
function patch(mat,w,d){
  mat.onBeforeCompile=s=>{s.uniforms.uN=NIGHT;if(d){const D=DT[d.n];s.uniforms.dA=D.a;s.uniforms.dB=D.n;s.uniforms.dS={value:new T.Vector3(d.u/D.s,d.v/D.s,d.k)}}
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=(modelMatrix*vec4(position,1.)).y;');
    if(d)s.fragmentShader=s.fragmentShader.replace('void main() {',DGL+'void main() {').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=dN(normal,dU,texture2D(dB,dU).xyz*2.-1.,dM*1.1);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;uniform float uN;float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+(d?'uniform sampler2D dA,dB;uniform vec3 dS;float dM;vec2 dU;\n':''))
     .replace('#include <map_fragment>',`#include <map_fragment>\ndiffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.72)*.9;diffuseColor.rgb*=mix(.68,1.,smoothstep(-.5,5.,vH));`+(d?`dU=vUv*dS.xy;dM=dS.z${d.m?'*(1.-smoothstep(.02,.07,abs(texture2D(roughnessMap,vUv).r-.588)))':''};vec3 dt=texture2D(dA,dU).rgb;dt*=dt*2.5;vec3 dl=texture2D(dA,dU*.137+.31).rgb;diffuseColor.rgb*=mix(vec3(1.),dt*mix(1.,dl.g*dl.g*2.5,.3),dM);`:'')+(w?`float gw=texture2D(roughnessMap,vUv).b;float hc=h1(floor(vUv*2.));float cv=step(.62,fract(hc*9.7))*step(fract(hc*5.3)*.7,fract(vUv.y*2.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.48,.43),gw*cv*${w===2?'0.':'.5'});`:''))
     .replace('#include <emissivemap_fragment>',w?`#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gw*step(.5,hc)*uN*mix(vec3(1.,.5,.16),vec3(1.,.72,.4),fract(hc*7.3))*(.7+.5*fract(hc*3.1));`:'#include <emissivemap_fragment>')};
  mat.customProgramCacheKey=()=>'p'+(w===2?2:!!w)+(d?'d'+!!d.m:'');return mat;
}
function roofM(kind,c){
  const key='roof'+kind+c;if(cache[key])return cache[key];const S=512,[a,g]=cvs(S),[d,k]=cvs(256);g.fillStyle=tint(c,.6);g.fillRect(0,0,S,S);k.fillStyle='rgb(60,230,0)';k.fillRect(0,0,256,256);
  if(kind==='flat'){g.fillStyle=c;g.fillRect(0,0,S,S);k.fillStyle='rgb(128,240,0)';k.fillRect(0,0,256,256);for(let i=0;i<4000;i++){g.fillStyle=tint(c,.82+rnd()*.32);g.fillRect(rnd()*S,rnd()*S,4,4)}}
  else if(1){g.fillStyle=tint(c,.98);g.fillRect(0,0,S,S);k.fillStyle=kind==='tile'?'rgb(150,190,0)':'rgb(150,150,0)';k.fillRect(0,0,256,256)}
  else{const t=kind==='tile',h=t?32:20,w=t?26:32,n=Math.round(S/w);for(let j=0;j<S/h;j++)for(let i=-1;i<=n;i++){const W=S/n,x=i*W+(t?0:(j%2)*W/2),y=j*h,q=.8+rnd()*.36;const G=g.createLinearGradient(t?x:0,t?0:y,t?x+W:0,t?0:y+h);if(t){G.addColorStop(0,tint(c,q*.6));G.addColorStop(.5,tint(c,q*1.12));G.addColorStop(1,tint(c,q*.6))}else{G.addColorStop(0,tint(c,q*.85));G.addColorStop(1,tint(c,q*1.08))}g.fillStyle=G;g.fillRect(x+.6,y,W-1.2,h-2);
      const K=k.createLinearGradient(t?x/2:0,t?0:y/2,t?(x+W)/2:0,t?0:(y+h)/2);if(t){K.addColorStop(0,'rgb(70,200,0)');K.addColorStop(.5,'rgb(210,190,0)');K.addColorStop(1,'rgb(70,200,0)')}else{K.addColorStop(0,'rgb(100,150,0)');K.addColorStop(1,'rgb(190,130,0)')}k.fillStyle=K;k.fillRect(x/2,y/2,W/2-.6,h/2-1)}}
  const t=tex(d);return cache[key]=patch(new T.MeshStandardMaterial({map:tex(a,1),bumpMap:t,roughnessMap:t,bumpScale:.05,roughness:1,side:T.DoubleSide,envMapIntensity:.7}),false,kind==='flat'?{n:'gravier',u:14,v:14,k:.45}:{n:kind==='tile'?'tuile':'ardoise',u:RS[kind][0],v:RS[kind][1],k:1});
}
const lin=c=>new T.Color(c).convertSRGBToLinear();
const flat=(c,o={})=>cache['f'+c+(o.k||'')]||(cache['f'+c+(o.k||'')]=patch(new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.85,envMapIntensity:.8},o.m))));

/* ---------- Formes (mètres, +z vers le boulevard) ---------- */
const FL=3.1,BAY=3.4;
function mesh(g,m,p,x=0,y=0,z=0,r=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=r;o.castShadow=o.receiveShadow=true;p.add(o);return o}
const cube=(p,x,y,z,w,h,d,m,r=0)=>mesh(new T.BoxGeometry(w,h,d),typeof m==='string'?flat(m):m,p,x,y,z,r);
/* Habille une forme quelconque : u à l’horizontale, v dans la pente */
function skin(g,su,sv){if(g.index)g=g.toNonIndexed();g.computeVertexNormals();const P=g.attributes.position,U=new Float32Array(P.count*2),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),t=new T.Vector3(),s=new T.Vector3();
  for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);n.crossVectors(b.clone().sub(a),c.clone().sub(a)).normalize();if(n.y<0)n.negate();t.set(n.z,0,-n.x);if(t.lengthSq()<1e-6)t.set(1,0,0);t.normalize();s.crossVectors(n,t);if(s.y<0)s.negate();[a,b,c].forEach((v,j)=>{U[(i+j)*2]=v.dot(t)/su;U[(i+j)*2+1]=v.dot(s)/sv})}
  g.setAttribute('uv',new T.BufferAttribute(U,2));return g}
const RS={tile:[4.6,5.4],slate:[4.4,4.4],flat:[14,14]};
function tri(p,v,m,x,y,z,r,sc=[BAY*2,FL*2]){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));return mesh(skin(g,...sc),m,p,x,y,z,r||0)}
const quad=(a,b,c,d)=>[a,b,c,a,c,d].flat();
/* tronc de toit : rectangle bas vers rectangle haut */
function frus(p,x,z,y,a,b,h,a2,b2,rf,r){const A=[-a,0,-b],B=[a,0,-b],C=[a,0,b],D=[-a,0,b],E=[-a2,h,-b2],F=[a2,h,-b2],G=[a2,h,b2],H2=[-a2,h,b2];tri(p,[...quad(A,E,F,B),...quad(B,F,G,C),...quad(C,G,H2,D),...quad(D,H2,E,A),...quad(E,H2,G,F)],roofM(...rf),x,y,z,r,RS[rf[0]])}
function hip(p,x,z,w,d,y,h,rf,ov=.8,r){const a=w/2+ov,b=d/2+ov,m=Math.min(a,b);frus(p,x,z,y,a,b,h,Math.max(.05,a-m),Math.max(.05,b-m),rf,r)}
function mans(p,x,z,w,d,y,h,rf,r,h2=2){const a=w/2+.5,b=d/2+.5,k=h*.32;frus(p,x,z,y,a,b,h,a-k,b-k,rf,r);const m=Math.min(a,b)-k;frus(p,x,z,y+h,a-k,b-k,h2,Math.max(.05,a-k-m),Math.max(.05,b-k-m),rf,r)}
function gable(p,x,z,w,d,y,h,rf,wall,ov=.5,r,o={}){
  const X=o.ax?o.ax==='x':w>=d,a=w/2,b=d/2,g=new T.Group();g.position.set(x,y,z);g.rotation.y=r||0;p.add(g);
  const L=X?a:b,W=X?b:a,k=h*(W+ov)/W,f=(l,s,t)=>X?[l,t,s]:[s,t,l],e=o.cop?-.35:ov;
  tri(g,[...quad(f(-L-e,-W-ov,h-k),f(-L-e,0,h),f(L+e,0,h),f(L+e,-W-ov,h-k)),...quad(f(L+e,W+ov,h-k),f(L+e,0,h),f(-L-e,0,h),f(-L-e,W+ov,h-k))],roofM(...rf),0,.12,0,0,RS[rf[0]]);
  for(const s of[-L,L]){
    if(o.step)for(let i=0;i<5;i++){const ww=2*W*(1-i/5)+.7;const m=facade('blank',wall);const q=skin(new T.BoxGeometry(X?.8:ww,h/5+.7,X?ww:.8),BAY*2,FL*2);mesh(q,m,g,X?s:0,h/5*(i+.5)+.3,X?0:s);cube(g,X?s:0,h/5*(i+1)+.7,X?0:s,X?1:ww+.2,.25,X?ww+.2:1,o.step)}
    else{tri(g,[f(s,-W,0),f(s,0,h),f(s,W,0)].flat(),facade('blank',{...wall,ds:1}),0,0,0);
      if(o.cop){const l=Math.hypot(W,h),an=Math.atan2(h,W);for(const q of[-1,1]){const c=cube(g,X?s:q*W/2,h/2+.2,X?q*W/2:s,X?.62:l+.4,.3,X?l+.4:.62,o.cop);X?c.rotation.x=q*an:c.rotation.z=-q*an}}}
  }
}
/* w,d en mètres ; fl étages ; s style de mur ; o : y, h, co corniche, sc bandeaux, pl soubassement, qo chaînes d’angle, rf toit */
function box(p,x,z,w,d,fl,s,win='win',o={}){
  if(typeof s==='string')s={c:s};
  const h=o.h||fl*FL,y=o.y||0,g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,n=o.h&&!fl?h/FL:fl,ou=rnd()*40|0,ov2=rnd()*40|0,G=new T.Group();G.position.set(x,y,z);G.rotation.y=o.r||0;p.add(G);
  for(let f=0;f<6;f++){const L=f<2?d:w,k=Math.max(1,Math.round(L/(o.bay||BAY)));for(let i=f*4;i<f*4+4;i++)if(f===2||f===3)u.setXY(i,u.getX(i)*w/14,u.getY(i)*d/14);else u.setXY(i,ou+f+u.getX(i)*k/2,ov2+u.getY(i)*n/2)}
  const m=facade(win,s),e=o.end?facade(o.end,s):m,side=o.south?facade(o.south,o.ss||s):m,nor=o.north?facade(o.north,o.ns||s):m,top=o.tm||roofM('flat',o.top||'#a9a498');
  mesh(g,[e,e,top,top,nor,side],G,0,h/2,0);
  if(o.pl)cube(G,0,.6-y*0,0,w+.3,1.2,d+.3,o.pl);
  if(o.sc){const st=o.scn||1;for(let i=st;i<fl;i+=st)cube(G,0,i*FL+.05,0,w+.35,.32,d+.35,o.sc)}
  if(o.qo)for(const a of[-1,1])for(const b of[-1,1])for(let i=0;i<h/1.1-.5;i++){const l=i%2?1.5:1;cube(G,a*(w/2-l/2+.1),i*1.1+.55,b*(d/2-l/2+.1),l,.98,l,o.qo)}
  if(o.pi){const k=Math.round(w/(o.bay||BAY));for(let i=0;i<=k;i++)for(const b of[-1,1])cube(G,(i/k-.5)*w,h/2,b*(d/2+.12),.5,h,.4,o.pi)}
  const t=y+h,rf=o.rf;
  if(o.co){cube(G,0,h-.1,0,w+1.1,.5,d+1.1,o.co);cube(G,0,h-.6,0,w+.6,.5,d+.6,o.co)}
  if(rf){const H0=o.rh||5;({hip:()=>hip(p,x,z,w,d,t,H0,rf,o.ov,o.r),mans:()=>mans(p,x,z,w,d,t,H0,rf,o.r,o.rh2),gab:()=>gable(p,x,z,w,d,t,H0,rf,s,o.ov,o.r,o),asia:()=>asia(p,x,z,w,d,t,H0,rf,o.ov||2,o.r)})[o.rt||'hip']()}
  else if(!o.np){const pm=o.par||s.c;for(const b of[-1,1]){cube(G,0,h+.45,b*(d/2-.15),w+.3,.9,.4,pm);cube(G,b*(w/2-.15),h+.45,0,.4,.9,d,pm)}if(w>10&&d>7&&!o.nk){cube(G,w*.22,h+1,0,3.4,2,2.8,'#b5b1a7');cube(G,-w*.28,h+.6,d*.1,1.6,1.2,1.6,'#9a9890')}}
  return t;
}
function asia(p,x,z,w,d,y,h,rf,ov,r,lift=.45){
  const a=w+ov*2,b=d+ov*2,g=new T.PlaneGeometry(a,b,20,14);g.rotateX(-Math.PI/2);const q=g.attributes.position,m=Math.min(a,b)/2;
  for(let i=0;i<q.count;i++){const X=Math.abs(q.getX(i)),Z=Math.abs(q.getZ(i)),t=Math.min(a/2-X,b/2-Z)/m;q.setY(i,h*Math.pow(Math.max(0,t),1.15)+ov*lift*Math.pow(X/a*2*Z/b*2,7)-.1)}
  mesh(skin(g,...RS[rf[0]]),roofM(...rf),p,x,y+.2,z,r||0);cube(p,x,y+.02,z,a-.8,.28,b-.8,'#e9e2cf',r||0);
}
const cyl=(p,x,z,r,h,m,y=0,r2=r,n=20)=>mesh(new T.CylinderGeometry(r2,r,h,n),typeof m==='string'?flat(m):m,p,x,y+h/2,z);
function turret(p,x,z,r,fl,s,win,rh,rf,y=0,n=12){const g=new T.CylinderGeometry(r,r,fl*FL,n),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*Math.max(2,Math.round(r*6.28/BAY))/2,u.getY(i)*fl/2);mesh(g,facade(win,s),p,x,y+fl*FL/2,z);if(rh)cone(p,x,z,r*1.25,rh,y+fl*FL,rf,n)}
const cone=(p,x,z,r,h,y,rf,n=4)=>mesh(skin(new T.ConeGeometry(r,h,n),...RS[rf[0]]),roofM(...rf),p,x,y+h/2,z,n===4?Math.PI/4:0);
function cols(p,x,z,n,gap,r,h,m,y=0,axis='x'){for(let i=0;i<n;i++){const k=(i-(n-1)/2)*gap,X=axis==='x'?x+k:x,Z=axis==='x'?z:z+k;cyl(p,X,Z,r,h,m,y,r*.86,16);if(r>.5){cube(p,X,y+h-.25,Z,r*2.7,.5,r*2.7,m);cube(p,X,y+.2,Z,r*2.6,.4,r*2.6,m)}}}
/* Prisme sur contour libre, façade déroulée le long du périmètre. mat peut être une fonction (milieu d'arête) → matière */
function prism(p,pts,h,mat,y=0,x=0,z=0,top='#a9a498',o={}){
  const fl=o.fl||h/FL,by=new Map(),rings=[pts,...(o.holes||[])];
  rings.forEach((P,ri)=>{let A=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1]});if((A<0)!==(ri>0))P=P.slice().reverse();
    P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l<.05)return;const m=typeof mat==='function'?mat((a[0]+b[0])/2,(a[1]+b[1])/2,l):mat;let g=by.get(m);if(!g)by.set(m,g={v:[],u:[],L:rnd()*40|0});const n=o.smooth?l/BAY:Math.max(l>1.6?1:.001,Math.round(l/BAY)),q=g.L/2,w=(g.L+n)/2,H0=fl/2;g.L+=n;if(!o.smooth)g.L=Math.ceil(g.L);
      g.v.push(a[0],0,a[1],b[0],h,b[1],b[0],0,b[1],a[0],0,a[1],a[0],h,a[1],b[0],h,b[1]);g.u.push(q,0,w,H0,w,0,q,0,q,H0,w,H0)})});
  for(const[m,g]of by){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(g.v,3));q.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));q.computeVertexNormals();mesh(q,m,p,x,y,z)}
  const sh=new T.Shape(pts.map(q=>new T.Vector2(q[0],-q[1])));(o.holes||[]).forEach(H=>sh.holes.push(new T.Path(H.map(q=>new T.Vector2(q[0],-q[1])))));
  const s=new T.ShapeGeometry(sh);s.rotateX(-Math.PI/2);const uu=s.attributes.uv;for(let i=0;i<uu.count;i++)uu.setXY(i,uu.getX(i)/14,uu.getY(i)/14);const T0=Array.isArray(top)?roofM(...top):roofM('flat',top);mesh(s,T0,p,x,y+h-(o.par?.5:0),z);if(y>.5)mesh(s,T0,p,x,y+.02,z);
  if(o.par||o.co)rings.forEach(P=>P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l<.4)return;const m=cube(p,x+(a[0]+b[0])/2,y+h+(o.co?.1:.02),z+(a[1]+b[1])/2,l+.25,o.co?.4:.16,o.co?1.1:.46,o.co||o.par);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}))}
const chim=(p,x,z,y,h,s=BRK)=>{mesh(skin(new T.BoxGeometry(1.7,h,1.3),BAY*2,FL*2),facade('blank',s),p,x,y+h/2,z);cube(p,x,y+h,z,2.1,.35,1.7,'#d8cbb2');for(const a of[-.45,.45])cyl(p,x+a,z,.2,.8,'#a5553a',y+h,.17,8)};
/* Lucarne tournée vers dir (0 nord, 1 est… en quarts de tour) */
function dorm(p,x,y,z,a,s,rf,o={}){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=a;p.add(g);const w=o.w||2.2,h=o.h||2.4;box(g,0,-1.2,w,3.4,1,s,o.win||'win',{h,bay:w,np:1});o.hip?hip(g,0,-1.2,w,3.4,h,o.hip,rf,.25):gable(g,0,-1.4,w,3.8,h,o.g||1.3,rf,s,.25,0,{ax:'z'})}
const dorms=(p,n,gap,x,y,z,s,rf,o)=>{for(let i=0;i<n;i++)dorm(p,x+(i-(n-1)/2)*gap,y,z,o&&o.a||0,s,rf,o)};
const steps=(p,x,z,w,n,m='#cfc8b8',dz=1)=>{for(let i=0;i<n;i++)cube(p,x,(n-i)*.17-.085,z+i*.42*dz,w,.17,.45+.02*i,m)};
const door=(p,x,z,w,h,c='#3a2c22',y=0)=>{cube(p,x,y+h/2,z,w+.7,h+.4,.25,'#e6dcc6');cube(p,x,y+h/2-.1,z+.1,w,h-.2,.25,c)};
