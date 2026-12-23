/* ---------- Scène ---------- */
async function start3D(){
  const[D,NL,gT,TN,WK,PK,AL,aT]=await Promise.all([fetch('campus.json').then(r=>r.json()),fetch('neerlandais.json').then(r=>r.json()),new T.TextureLoader().loadAsync('ground.jpg'),fetch('terrain.json').then(r=>r.json()),fetch('walk.json').then(r=>r.json()),fetch('parc.json').then(r=>r.json()).catch(()=>null),fetch('alentours.json').then(r=>r.json()),new T.TextureLoader().loadAsync('alentours.jpg')]);
  const cv=$('cv'),stage=$('stage');
  const ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,8,5000),ctl=new T.OrbitControls(cam,cv);
  Object.assign(ctl,{enableDamping:true,dampingFactor:.08,maxPolarAngle:1.5,minDistance:50,maxDistance:2600,screenSpacePanning:false});
  const hemi=new T.HemisphereLight(0xffffff,0x9aa888,.75),sun=new T.DirectionalLight(0xffffff,1);sc.add(hemi,sun);
  sun.position.set(470,520,260);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-680,right:680,top:480,bottom:-600,near:50,far:1700});sun.shadow.bias=-.0006;sun.shadow.normalBias=.7;
  /* Ciel : fond dégradé et reflets dans les vitres */
  const skyTex=n=>{const[c,g]=cvs(1024,512),G=g.createLinearGradient(0,0,0,512);(n?[[0,'#060d20'],[.6,'#122148'],[1,'#27365f']]:[[0,'#4f93c8'],[.55,'#a5cfe6'],[1,'#e9f1ee']]).forEach(q=>G.addColorStop(...q));g.fillStyle=G;g.fillRect(0,0,1024,512);
    if(n)for(let i=0;i<170;i++){g.fillStyle='#ffffff'+['55','88','cc'][i%3];g.fillRect(rnd()*1024,rnd()*330,1.4,1.4)}
    else for(let i=0;i<16;i++){const x=rnd()*1024,y=30+rnd()*230,w=60+rnd()*110;for(let k=0;k<26;k++){const X=x+(rnd()-.5)*w*2,r=12+rnd()*26*(1-Math.abs(X-x)/w/1.3),Y=y-rnd()*12;const q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,'#ffffff30');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(X-r,Y-r,2*r,2*r)}}
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
  const bgs=[skyTex(0),skyTex(1)],pm=new T.PMREMGenerator(ren);
  const envs=[0,1].map(n=>{const e=new T.Scene(),g=new T.SphereGeometry(50,32,24),q=g.attributes.position,C=[];const up=lin(n?'#0a1430':'#6fa8d6'),ho=lin(n?'#2a3a66':'#eef3f2'),dn=lin(n?'#0a0f1c':'#7d8064'),k=new T.Color();for(let i=0;i<q.count;i++){const y=q.getY(i)/50;y>0?k.copy(ho).lerp(up,Math.pow(y,.6)):k.copy(ho).lerp(dn,Math.min(1,-y*5));C.push(k.r,k.g,k.b)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));e.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,toneMapped:false})));return pm.fromScene(e,.02).texture});

  /* Relief IGN (cm, origine à 68 m d'altitude) */
  const HT=new Int16Array(Uint8Array.from(atob(TN.b),c=>c.charCodeAt(0)).buffer),NX=TN.nx,NZ=TN.nz,aR=ringAlt(AL),alt=(x,z)=>{const[a,b,c,d]=D.plate;if(x<a||x>b||z<c||z>d)return aR(x,z);const u=Math.max(0,Math.min(NX-1.001,(x-a)/(b-a)*(NX-1))),v=Math.max(0,Math.min(NZ-1.001,(z-c)/(d-c)*(NZ-1))),i=u|0,j=v|0,p=u-i,q=v-j,k=j*NX+i;return((HT[k]*(1-p)+HT[k+1]*p)*(1-q)+(HT[k+NX]*(1-p)+HT[k+NX+1]*p)*q)/100};
  /* Sol redessiné d'après les tracés IGN */
  let deckY=()=>null;const top=(x,z)=>deckY(x,z)??alt(x,z);const[PX0,PX1,PZ0,PZ1]=D.plate,gm={},GC={g:['#ffffff','#39476e'],side:['#6f7a55','#1c2738']};
  gT.encoding=T.sRGBEncoding;gT.anisotropy=8;
  {const m=gm.g=new T.MeshStandardMaterial({map:gT,roughness:1,envMapIntensity:.6}),nz=(()=>{const S=512,[c,g]=cvs(S);g.fillStyle='#d2d2d2';g.fillRect(0,0,S,S);for(let i=0;i<15000;i++){const v=165+rnd()*90|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rnd()*S,rnd()*S,1.5,2+rnd()*4)}return tex(c)})();
   m.onBeforeCompile=q=>{q.uniforms.nz={value:nz};q.uniforms.dH=DT.herbe.a;q.uniforms.dG=DT.gravier.a;q.uniforms.dP=DT.asphalte.a;q.uniforms.dHn=DT.herbe.n;q.uniforms.dGn=DT.gravier.n;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xz;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;uniform sampler2D nz,dH,dG,dP,dHn,dGn;vec3 gN;vec2 gU;\n').replace('void main() {',DGL+'void main() {').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=dN(normal,gU,gN,1.);').replace('#include <map_fragment>',`float gd=length(vG-cameraPosition.xz),near=1.-smoothstep(25.,90.,gd),close=1.-smoothstep(4.,26.,gd);
vec2 jit=(vec2(texture2D(nz,vG/1.9).r,texture2D(nz,vG.yx/1.5+.37).r)-.82)*2.6*near;diffuseColor*=texture2D(map,vUv+jit/vec2(1145.,-675.));
float gn=texture2D(nz,vG/9.).r*.6+texture2D(nz,vG/2.3).r*.4;diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.18))*(.2+.8*gn);
float gr=smoothstep(.0,.05,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)),rd=smoothstep(.05,.12,diffuseColor.r-diffuseColor.g)*(1.-gr);
vec2 pv=vG/vec2(.24,.12);pv.x+=.5*mod(floor(pv.y),2.);vec2 fw=fwidth(pv)+.03,pe=min(fract(pv),1.-fract(pv));float jo=smoothstep(vec2(.03),vec2(.03)+fw,pe).x*smoothstep(vec2(.05),vec2(.05)+fw,pe).y,tl=fract(sin(dot(floor(pv),vec2(12.99,78.23)))*43758.5);
float court=step(-104.,vG.x)*step(vG.x,-58.)*step(-22.,vG.y)*step(vG.y,34.);
diffuseColor.rgb*=mix(1.,(.72+.28*jo)*(.88+.24*tl),rd*close*court);
gU=vG/2.;vec3 th=texture2D(dH,vG/2.6).rgb,tg=texture2D(dG,vG/2.).rgb,tp=texture2D(dP,vG/1.6).rgb,t2=texture2D(dH,vG.yx/11.).rgb;th*=th*2.5;tg*=tg*2.5;tp*=tp*2.5;t2*=t2*2.5;float sd=(1.-gr)*(1.-rd);
diffuseColor.rgb*=mix(vec3(1.),th*mix(vec3(1.),t2,.45),gr*near)*mix(vec3(1.),mix(vec3(1.),tg,.7),sd*near)*mix(vec3(1.),tp,rd*(1.-court)*near);
gN=mix(vec3(0.,0.,1.),gr>.5?texture2D(dHn,gU).xyz*2.-1.:texture2D(dGn,gU).xyz*2.-1.,near*(1.-rd)*.8);`)};
   const g=new T.PlaneGeometry(PX1-PX0,PZ1-PZ0,NX-1,NZ-1).rotateX(-Math.PI/2),q=g.attributes.position;for(let k=0;k<q.count;k++)q.setY(k,HT[k]/100);g.computeVertexNormals();g.translate((PX0+PX1)/2,0,(PZ0+PZ1)/2);const e=new T.Mesh(g,m);e.receiveShadow=true;sc.add(e);
   gm.side=new T.MeshStandardMaterial({color:lin(GC.side[0]),roughness:1,side:T.DoubleSide});const v=[],B=3,rim=[];for(let a=0;a<NX;a++)rim.push([a,0]);for(let a=1;a<NZ;a++)rim.push([NX-1,a]);for(let a=NX-2;a>=0;a--)rim.push([a,NZ-1]);for(let a=NZ-2;a>=0;a--)rim.push([0,a]);
   const at=([a,b])=>[PX0+a/(NX-1)*(PX1-PX0),HT[b*NX+a]/100,PZ0+b/(NZ-1)*(PZ1-PZ0)];for(let k=1;k<rim.length;k++){const a=at(rim[k-1]),b=at(rim[k]);v.push(...a,...b,b[0],b[1]-B,b[2],...a,b[0],b[1]-B,b[2],a[0],a[1]-B,a[2])}const w=new T.BufferGeometry();w.setAttribute('position',new T.Float32BufferAttribute(v,3));w.computeVertexNormals();sc.add(new T.Mesh(w,gm.side));const ar=around(AL,aT,alt,D.plate,innerWidth<700);sc.add(ar);const gi=m.clone();gi.onBeforeCompile=m.onBeforeCompile;gi.side=T.DoubleSide;gm.gi=gi;gm.ro=ar.userData.ro;gm.go=ar.userData.go;GC.gi=GC.ro=GC.go=GC.g;gm.rw=ar.userData.rw;gm.rr=ar.userData.rr;GC.rw=GC.cw=['#d3cabb','#5a5c6c'];GC.rr=GC.cr=['#bdb5a6','#464a5c'];gm.cw=flat('#d3cabb');gm.cr=flat('#bdb5a6');const si=new T.MeshStandardMaterial({color:lin('#b9b4a8'),roughness:.9,side:T.DoubleSide});deckY=decks(AL,D.plate,{gi,go:ar.userData.go,si,so:ar.userData.so},sc)}
  /* Voisinage IGN : volumes neutres */
  const misc=new T.Group();sc.add(misc);{const m=flat('#d3cabb');D.ctx.forEach((q,i)=>{const[a,b]=TN.ctx[i];prism(misc,q.o,q.h+b-a+.4,m,a-.4,0,0,'#bdb5a6',{holes:q.i})})}
  /* Arbres du relevé laser */
  const TR=D.trees.filter(([x,z])=>!(Math.abs(x-234.6)<16.5&&Math.abs(z+235)<18)&&!Object.values(D.P).some(l=>l.some(q=>!q.low&&inP(q,x,z)))),dummy=new T.Object3D(),leafTex=(()=>{const[c,g]=cvs(256);for(let i=0;i<330;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*112,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,v=.62+rnd()*.5;g.fillStyle=`rgb(${205*v|0},${225*v|0},${175*v|0})`;g.save();g.translate(x,y);g.rotate(rnd()*6);g.beginPath();g.ellipse(0,0,11,5.6,0,0,7);g.fill();g.restore()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t})();
  const crownG=(()=>{const P=[],N=[],U=[],C=[],v=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),n=34;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.4+rnd()*.5,r=Math.sqrt(1-y*y)*(.5+rnd()*.24),c=[Math.cos(a)*r,y*.66,Math.sin(a)*r],z=.38+rnd()*.14;e.set(rnd()*3,rnd()*6,rnd()*6);q.setFromEuler(e);const no2=new T.Vector3(c[0],c[1]+.28,c[2]).normalize(),sh=.55+.45*Math.min(1,(y+1)/1.5)*(.8+rnd()*.3);[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(([a2,b2])=>{v.set(a2*z,b2*z,0).applyQuaternion(q);P.push(c[0]+v.x,c[1]+v.y,c[2]+v.z);const m=no2.clone().addScaledVector(v,.6).normalize();N.push(m.x,m.y,m.z);U.push((a2+1)/2,(b2+1)/2);C.push(sh,sh,sh)})}const g=new T.BufferGeometry();[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]].forEach(([k,a,s])=>g.setAttribute(k,new T.Float32BufferAttribute(a,s)));return g})();
  const lm=new T.MeshStandardMaterial({map:leafTex,alphaTest:.4,side:T.DoubleSide,roughness:.9,vertexColors:true,envMapIntensity:.55});lm.emissive=lin('#1d2a10');lm.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))};
  const LC=['#5d7f36','#6b8c3c','#7d9a45','#54753a','#88a050','#64843f'].map(lin),WC=['#8a6a3c','#7d4a38','#93803f'].map(lin),leaf=new T.InstancedMesh(crownG,lm,TR.length),core=new T.InstancedMesh(new T.IcosahedronGeometry(.56,1),flat('#4a6636'),TR.length),coni=new T.InstancedMesh((()=>{const q=crownG.clone(),p=q.attributes.position;for(let i=0;i<p.count;i++){const y=Math.max(-1,Math.min(1.2,p.getY(i))),k=1.05-.82*(y+1)/2.1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}return q})(),lm,Math.max(1,TR.filter(t=>t[4]===2).length)),CI=[],yew=TR.filter(t=>t[4]===4),trunk=new T.InstancedMesh(new T.CylinderGeometry(.6,1,1,7),flat('#64503f'),TR.length);
  function plant(sel,hide){TR.forEach(([x,z,H,r,w],i)=>{const Y=alt(x,z),off=hide?hide(x,z,r,i):sel&&Math.hypot(x-sel.mid.x,z-sel.mid.z)<sel.size*.56+15,k=off?0:1,ch=w===2?H*.9:Math.min(H>5?H-2.3:H,Math.max(H*.7,Math.min(H,r*1.7)));dummy.rotation.set(0,i*1.7,0);dummy.position.set(x,Y+H-ch*.5,z);dummy.scale.set(k*r*1.12,k*ch*.53,k*r*1.12);dummy.updateMatrix();if(w===2){if(CI[i]==null)CI[i]=CI.n=(CI.n??-1)+1;coni.setMatrixAt(CI[i],dummy.matrix);dummy.scale.setScalar(0);dummy.updateMatrix()}else if(w===4){dummy.scale.setScalar(0);dummy.updateMatrix()}leaf.setMatrixAt(i,dummy.matrix);if(w===2){dummy.scale.set(k*r*.55,k*ch*.5,k*r*.55);dummy.updateMatrix()}core.setMatrixAt(i,dummy.matrix);const t=(H-ch*.55),b=.1+H*.014;dummy.position.y=Y+t/2;dummy.scale.set(k*b,k*Math.max(.1,t),k*b);dummy.updateMatrix();trunk.setMatrixAt(i,dummy.matrix)});[leaf,core,trunk,coni].forEach(m=>m.instanceMatrix.needsUpdate=true);ren.shadowMap.needsUpdate=true}
  plant(null);TR.forEach((t,i)=>{leaf.setColorAt(i,t[4]===3?lin('#5b2a35'):t[4]===1?WC[i%3]:LC[rnd()*6|0]);if(t[4]===2)coni.setColorAt(CI[i],lin(['#3f5f3a','#4a6b45','#38553c'][i%3]))});leaf.castShadow=leaf.receiveShadow=trunk.castShadow=true;coni.castShadow=coni.receiveShadow=true;sc.add(leaf,core,trunk,coni);for(const[x,z,H,r]of yew){const m=mesh(new T.ConeGeometry(r,H,12),flat('#35592f'),sc,x,alt(x,z)+H/2,z)}
  if(PK){const p=parc(PK,alt);merge(p.w);sc.add(p.g,p.w)}
  // Lampadaires
  const lamps=D.lamps;
  const bulb=new T.MeshStandardMaterial({color:0xf4f1e6,emissive:0xffc26a,emissiveIntensity:0}),lm2=new T.InstancedMesh(new T.SphereGeometry(.9,8,6),bulb,lamps.length);lamps.forEach(([x,y],i)=>{dummy.rotation.set(0,0,0);dummy.position.set(x,alt(x,y)+4.6,y);dummy.scale.setScalar(.6);dummy.updateMatrix();lm2.setMatrixAt(i,dummy.matrix)});sc.add(lm2);{const po=new T.InstancedMesh(new T.CylinderGeometry(.09,.13,4.2,6),flat('#2e3a36'),lamps.length);lamps.forEach(([x,y],i)=>{dummy.scale.setScalar(1);dummy.position.set(x,alt(x,y)+2.1,y);dummy.updateMatrix();po.setMatrixAt(i,dummy.matrix)});po.castShadow=true;sc.add(po)}
  // Halos au sol
  const hc=document.createElement('canvas');hc.width=hc.height=64;{const g=hc.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#ff9d3cc0');q.addColorStop(1,'#ff9d3c00');g.fillStyle=q;g.fillRect(0,0,64,64)}
  const halo=new T.InstancedMesh(new T.PlaneGeometry(26,26).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(hc),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),lamps.length);lamps.forEach(([x,y],i)=>{dummy.position.set(x,alt(x,y)+.5,y);dummy.rotation.set(-Math.atan((alt(x,y+6)-alt(x,y-6))/12),0,Math.atan((alt(x+6,y)-alt(x-6,y))/12));dummy.updateMatrix();halo.setMatrixAt(i,dummy.matrix)});sc.add(halo);

  // Une maison = un maillage par matière, pour rester fluide sur téléphone
  function merge(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map(),v=new T.Vector3(),nm=new T.Matrix3(),mx=new T.Matrix4();
    g.traverse(o=>{if(!o.isMesh)return;mx.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mx);const q=o.geometry,P=q.attributes.position,N=q.attributes.normal,U=q.attributes.uv,I=q.index,n=I?I.count:P.count;
      const gs=Array.isArray(o.material)?q.groups.map(a=>[a.start,a.count,o.material[a.materialIndex]]):[[0,n,o.material]];
      for(const[a,c,m]of gs){let b=by.get(m);if(!b)by.set(m,b={p:[],n:[],u:[]});for(let i=a;i<a+c;i++){const k=I?I.getX(i):i;v.fromBufferAttribute(P,k).applyMatrix4(mx);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,k).applyMatrix3(nm).normalize();b.n.push(v.x,v.y,v.z);U?b.u.push(U.getX(k),U.getY(k)):b.u.push(0,0)}}});
    g.clear();for(const[m,b]of by){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));q.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));mesh(q,m,g)}}
  merge(misc);
  /* Collège néerlandais : modèle détaillé (fenêtre par fenêtre) */
  const glow=[];
  function dutch(){const B0=Uint8Array.from(atob(NL.b64),c=>c.charCodeAt(0)).buffer,n=NL.n,P=new Int16Array(B0,0,n*3),U=new Int16Array(B0,n*6,n*2),N=new Int8Array(B0,n*10,n*3),g=new T.Group();
    const gw=(c,e)=>{const m=flat(c,{k:'gl'+e,m:{emissive:lin(e),emissiveIntensity:0}});glow.push(m);return m},pl=facade('blank',{c:'#e6c98c'}),W={plaster:pl,roof:roofM('flat','#8c918f'),plinth:flat('#4a3b43'),coping:flat('#cfc3a6'),frame:flat('#efe6cd'),stone:flat('#c9c0ae'),tiley:flat('#dfb765'),tileg:flat('#8d8779'),mosaic:flat('#6f8fb8',{k:'m',m:{roughness:.3}}),mosaicd:flat('#5f7da3'),metal:flat('#3a3d40'),metalw:flat('#e9e7e0'),dark:flat('#2f2b2b'),chair:flat('#e4472f'),soil:flat('#54402f'),
      room0:flat('#3b342c'),room1:gw('#6b5b45','#ffb765'),room2:gw('#5b5346','#e8b070'),roomside:flat('#6a5d47'),curA:gw('#e6dfcc','#a06a34'),curB:flat('#9fb0bb'),curG:gw('#d9a441','#c98a28'),fb:flat('#23408e',{k:'d',m:{side:2}}),fw:flat('#f4f2ec',{k:'d',m:{side:2}}),frd:flat('#cf2e37',{k:'d',m:{side:2}}),
      glass:new T.MeshStandardMaterial({color:lin('#2b363c'),roughness:.05,transparent:true,opacity:.42,depthWrite:false,envMapIntensity:1.2}),water:new T.MeshStandardMaterial({color:lin('#4f86a8'),roughness:.04,transparent:true,opacity:.4,depthWrite:false}),skylight:gw('#c3d0cf','#a08a50'),brickglass:gw('#8fb0ac','#d9b878')};
    for(const[k,o,c]of NL.parts){const q=new T.BufferGeometry(),p=new Float32Array(c*3),u=new Float32Array(c*2),m=new Float32Array(c*3);for(let i=0;i<c*3;i++){p[i]=P[o*3+i]/500;m[i]=N[o*3+i]/127}for(let i=0;i<c;i++){u[i*2]=U[(o+i)*2]/200/(BAY*2);u[i*2+1]=U[(o+i)*2+1]/200/(FL*2)}q.setAttribute('position',new T.BufferAttribute(p,3));q.setAttribute('normal',new T.BufferAttribute(m,3));q.setAttribute('uv',new T.BufferAttribute(u,2));mesh(q,W[k],g)}
    g.position.set(NLX[0],0,NLX[1]);g.rotation.y=NLX[2];return g}
  /* Maisons */
  const hits=[];
  D.P['maison-des-etudiants-canadiens'][0].h=16.4;D.P['fondation-emile-et-louise-deutsch-de-la-meurthe'][1].t=17;{const q=D.P['college-franco-britannique'];q[3].t=18.6;Object.assign(q[1],{d:40,c:[-229.5,-66]});Object.assign(q[0],{w:52,c:[-257.2,-47.06]})}
  for(const h of H){
    const S=ST[h.s],L=(S&&S.prep?S.prep(D.P[h.s]):D.P[h.s]).map(q=>q.low||!S||!S.eave?q:{...q,h:q.h*S.eave}),pt=q=>q.k==='r'?[q.c]:q.o,A=L.flatMap(pt),cx=(Math.min(...A.map(v=>v[0]))+Math.max(...A.map(v=>v[0])))/2,cz=(Math.min(...A.map(v=>v[1]))+Math.max(...A.map(v=>v[1])))/2;
    const g=new T.Group();const by=TN.base[h.s]||0;h.y=by;g.position.set(cx,by,cz);const w=new T.Group();w.position.set(-cx,0,-cz);g.add(w);let ex=null;
    if(S)for(const q of L){if(S.only&&!S.only.includes(q.b))continue;const Q=S.b&&S.b[q.b]?{...S,...S.b[q.b]}:S;let t=w;if(h.a2&&q.b==='3'){ex=ex||new T.Group();t=ex}q.k==='r'?rbox(t,q,Q,L):ppoly(t,q,Q)}
    if(DET[h.s])DET[h.s](w,L);
    if(h.s==='college-neerlandais')w.add(dutch());
    merge(g);if(ex){const e=new T.Group(),f=new T.Group();f.position.set(-cx,0,-cz);f.add(ex);e.add(f);merge(e);h.ext=e;g.add(e);e.traverse(o=>{if(o.isMesh)o.userData.ext=1})}
    sc.add(g);h.g=g;h.k=1;
    g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g);h.top=bb.max.y-by;h.size=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z);h.mid=bb.getCenter(new T.Vector3());
    g.traverse(o=>{if(o.isMesh){o.userData.h=h;hits.push(o)}});
    const b=document.createElement('button');b.textContent=h.l;b.dataset.h=h.s;b.tabIndex=-1;$('labels').append(b);h.el=b;h.w=b.offsetWidth;h.d=document.createElement('i');b.append(h.d);b.style.visibility='hidden';
  }
  {const a=byId['maison-des-eleves-ingenieurs-des-arts-et-metiers'];a.mid.set(177,a.y+15,-258);a.size=66;byId['college-neerlandais'].size=50}
  // Repère de sélection
  const ring=new T.Mesh(new T.RingGeometry(.982,1,160).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:lin('#e8401c'),transparent:true,opacity:.95,side:T.DoubleSide}));ring.visible=false;ring.frustumCulled=false;sc.add(ring);
  const ring2=new T.Mesh(ring.geometry.clone(),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,side:T.DoubleSide,toneMapped:false}));ring2.visible=false;ring2.frustumCulled=false;sc.add(ring2);
  const ringAt=(X,Z,R,rg=ring)=>{const p=rg.geometry.attributes.position,n=p.count/2;for(let i=0;i<p.count;i++){const a=(i%n)/(n-1)*Math.PI*2,q=R+(i<n?-.45:.45),x=X+Math.cos(a)*q,z=Z+Math.sin(a)*q;p.setXYZ(i,x,alt(x,z)+.45,z)}p.needsUpdate=true};
  // Tram et voitures
  const tg=[];const mover=(c,n,sp,col,l,w,hh,y,off)=>{for(let i=0;i<n;i++){const m=mesh(new T.BoxGeometry(w,hh,l),flat(Array.isArray(col)?col[i%col.length]:col),sc,0,y+hh/2,0);m.castShadow=false;tg.push({m,c,t:(i+rnd()*.6)/n,sp,off})}};
  const crv=p=>new T.CatmullRomCurve3(p.map(v=>new T.Vector3(v[0],0,v[1])),false,'centripetal'),tl=crv(D.paths.tram[0]);
  for(const[s,o,d]of[[.011,1.7,0],[-.011,-1.7,.5]])for(let i=0;i<4;i++){const m=mesh(new T.BoxGeometry(2.4,3.2,10),flat(i%3?'#e9efe9':'#1f9f92'),sc,0,1.9,0);m.castShadow=false;tg.push({m,c:tl,t:d+.2+i*.0088,sp:s,off:o})}
  const cc=['#f1f1ee','#30343a','#b43a2c','#3f6fa0','#c9c9c4'];D.paths.peri.forEach((p,i)=>mover(crv(p),Math.max(2,Math.round(p.reduce((s,v,k)=>k?s+Math.hypot(v[0]-p[k-1][0],v[1]-p[k-1][1]):0,0)/110)),i%2?.03:-.03,cc,4.4,1.9,1.5,.1,0));D.paths.jour.forEach((p,i)=>mover(crv(p),7,i?.011:-.011,cc,4.2,1.8,1.5,.1,1.2));
  const mv=dt=>{for(const o of tg){o.t=(o.t+o.sp*dt+1)%1;const p=o.c.getPointAt(o.t),d=o.c.getTangentAt(o.t);o.m.position.x=p.x-d.z*o.off;o.m.position.z=p.z+d.x*o.off;const X=o.m.position.x,Z=o.m.position.z;if(o.y==null)o.y=o.m.position.y;o.m.position.y=o.y+top(X,Z);o.m.rotation.set(-Math.atan((top(X+d.x*4,Z+d.z*4)-top(X-d.x*4,Z-d.z*4))/8),Math.atan2(d.x,d.z),0,'YXZ')}};mv(0);

  /* Caméra */
  let fly=null,spin=false;const V=(x,y,z)=>new T.Vector3(x,y,z);
  const to=(p,t,ms=1600)=>{if(calm){cam.position.copy(p);ctl.target.copy(t);fly=null}else fly={a:cam.position.clone(),b:p,c:ctl.target.clone(),d:t,t:0,ms}};
  function homeView(){const as=cam.aspect,f=as>1.5?1:1.5/as;return[V(-140*f,640*f,-85+860*f),V(-22,0,-88)]}
  const api={
    home(){if(walk.on)walk.exit();spin=false;const[p,t]=homeView();to(p,t)},
    pick(h,f){H.forEach(x=>x.el.classList.toggle('on',x===h));if(walk.on){if(h&&f!==false)walk.go(h);return}plant(h);ring.visible=!!h;
      if(!h){spin=false;if(f!==false)api.home();return}
      ringAt(h.mid.x,h.mid.z,h.size*.66);
      if(f){const as=Math.min(1.4,cam.aspect),d=Math.max(92,h.size*2.15)*(as<1.4?1.4/as*.8+.2:1),q=V(cam.position.x-h.mid.x,0,cam.position.z-h.mid.z).normalize();
        const F={'fondation-suisse':[-.4,-1],'maison-du-bresil':[-1,.3],'fondation-hellenique':[.6,1],'fondation-rosa-abreu-de-grancher':[-.45,1],'maison-internationale':[-.12,1],'college-franco-britannique':[.62,.8],'residence-julie-victoire-daubie':[-.6,1],'maison-de-la-coree':[-.12,1],'fondation-des-etats-unis':[-.35,1],'maison-des-afriques-lucien-paye':[1,.35],'fondation-biermans-lapotre':[-.45,1],'maison-du-maroc':[.45,1],'fondation-emile-et-louise-deutsch-de-la-meurthe':[.25,-1],'fondation-avicenne':[1,.45],'college-neerlandais':[-1,.4],'maison-degypte':[-.55,1],'maison-du-mexique':[-.3,1],'maison-heinrich-heine-fondation-de-lallemagne':[-.3,1],'maison-des-provinces-de-france':[-.35,-1],'college-despagne':[1,.12],'maison-du-japon':[1,-.12],'maison-du-cambodge':[-.3,1],'maison-du-portugal-andre-de-gouveia':[-.15,1],'fondation-danoise':[.75,-.72],'maison-de-litalie':[.95,-.3],'maison-inde':[1,-.2],'fondation-de-monaco':[-.75,-.75],'maison-internationale-agroparistech':[.78,.62],'fondation-victor-lyon':[-.15,1],'maison-des-etudiants-de-la-francophonie':[-1,.15],'maison-des-etudiants-armeniens':[.2,1],'maison-des-etudiants-suedois':[-.3,1],'maison-des-etudiants-de-lasie-du-sud-est':[-.6,.9],'maison-des-etudiants-chinois':[-.1,1]}[h.s];
        if(F)q.set(F[0],0,F[1]).normalize();else if(q.z<.2)q.set(-.4,0,1).normalize();
        to(V(h.mid.x+q.x*d*.86,h.y+d*.5+h.top*.3,h.mid.z+q.z*d*.86),V(h.mid.x,h.y+h.top*.38,h.mid.z));spin=!calm}},
    year(){dirty=true},
    night(){const n=st.night,i=n?1:0;for(const k in gm)gm[k].color.copy(lin(GC[k][i]));sc.background=bgs[i];sc.environment=envs[i];ren.toneMappingExposure=n?1.25:1.02;
      hemi.color.copy(lin(n?'#5f7bc0':'#cfe4f7'));hemi.groundColor.copy(lin(n?'#1c2440':'#8d8468'));hemi.intensity=n?.5:.42;sun.color.copy(lin(n?'#93aef0':'#ffe9c9'));sun.intensity=n?.5:1.5;
      NIGHT.value=n?1.5:0;glow.forEach(m=>m.emissiveIntensity=n?1.7:0);lm.emissiveIntensity=n?.25:1;bulb.emissiveIntensity=n?2:0;halo.visible=n;ren.shadowMap.needsUpdate=true}
  };
  const walk=makeWalk({W:WK,cam,ctl,cv,alt,D,TR,plant,ren,sun,sc,hits,ring,PK,marks:makeMarks({sc,alt,W:WK})});api.walk=walk;
  let over=null,lover=null;const isOver=()=>walk.on?walk.over:over||lover;
  const plan=makePlan({D,W:WK,PK,cam,ctl,alt,walk,over:isOver,flyTo(x,z){spin=false;const o=cam.position.clone().sub(ctl.target);if(o.length()<170||o.y<60)o.set(o.x,0,o.z).setLength(170).setY(130);if(o.length()>520)o.setLength(520);const t=V(x,alt(x,z),z);to(t.clone().add(o),t,1100)}});
  $('list').addEventListener('pointerover',e=>{const b=e.target.closest('[data-h]');lover=b?byId[b.dataset.h]:null});$('list').addEventListener('pointerleave',()=>lover=null);$('labels').addEventListener('pointerover',e=>{over=byId[e.target.dataset.h]||null});$('labels').addEventListener('pointerout',()=>over=null);
  let shown=null;function hint2(){const h=walk.on?null:isOver()||plan.hov,k=h&&h!==st.sel?h:null;if(k!==shown){shown=k;ring2.visible=!!k;if(k)ringAt(k.mid.x,k.mid.z,k.size*.66,ring2)}const f=plan.hov||isOver();H.forEach(x=>x.el.classList.toggle('hov',x===f));return f}
  let dirty=true;
  function grow(dt){let ch2=false;const f=calm?1:Math.min(1,dt*5);
    for(const h of H){const g=(h.v||h.a)<=st.year?1:0;if(h.k!==g){h.k+=(g-h.k)*f;if(Math.abs(g-h.k)<.004)h.k=g;h.g.scale.y=Math.max(.001,h.k);h.g.visible=h.k>.01;ch2=true}
      if(h.ext){const e=h.a2<=st.year;if(h.ext.visible!==e){h.ext.visible=e;ch2=true}}}
    if(ch2)ren.shadowMap.needsUpdate=true}
  /* Étiquettes */
  const pr=H.slice().sort((a,b)=>b.p-a.p),v3=V();let W=1,Hh=1;
  let lt=0;function labels(ov){const pl=$('plan'),used=[];const top=[{x:0,y:Hh-100,w:W,h:100},{x:W-300,y:0,w:300,h:62},{x:0,y:0,w:pl.offsetLeft+pl.offsetWidth+4,h:pl.offsetTop+pl.offsetHeight+4}];if(walk.on){lt++;for(const h of H)if(walk.sees(h)&&(lt%10===0||!h.d.textContent)){const q=walk.dist(h);h.d.textContent=q>7?q+' m':'ici'}};const ex=walk.on?52:0;
    const ord=[...new Set([ov,st.sel,...pr])].filter(Boolean);
    for(const h of ord){let ok=h.k>.6&&(!walk.on||walk.sees(h));v3.set(h.mid.x,h.y+h.top*h.k+4,h.mid.z).project(cam);const x=(v3.x+1)/2*W-(h.w+ex)/2,y=walk.on?Math.max(70,(1-v3.y)/2*Hh-38):(1-v3.y)/2*Hh-38;
      if(ok&&(v3.z>1||x<4||y<4||x+h.w+ex>W-4||y>Hh-30))ok=false;
      const r={x,y,w:h.w+ex,h:27};if(ok&&[...top,...used].some(u=>x<u.x+u.w+5&&x+r.w+5>u.x&&y<u.y+u.h+5&&y+r.h+5>u.y))ok=false;
      if(ok){used.push(r);h.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}h.el.style.visibility=ok?'visible':'hidden'}}
  /* Pointeur */
  let dp=null;const rc=new T.Raycaster(),ndc=new T.Vector2(),pickAt=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);rc.setFromCamera(ndc,cam);const q=rc.intersectObjects(hits.filter(o=>o.userData.h.k>.6&&!(o.userData.ext&&!o.userData.h.ext.visible)),false)[0];return q&&q.object.userData.h};
  cv.addEventListener('pointerdown',e=>{if(walk.on)return;dp=[e.clientX,e.clientY];fly=null;spin=false;stopTour()});
  cv.addEventListener('pointerup',e=>{if(!walk.on&&dp&&Math.hypot(e.clientX-dp[0],e.clientY-dp[1])<6){const h=pickAt(e);if(h){stopTour();pick(h)}}dp=null});
  let hv=0;cv.addEventListener('pointermove',e=>{if(walk.on||e.buttons||performance.now()-hv<60||e.pointerType==='touch')return;hv=performance.now();const h=pickAt(e);over=h||null;cv.style.cursor=h?'pointer':'grab'});cv.addEventListener('pointerleave',()=>over=null);
  cv.addEventListener('wheel',()=>{fly=null;spin=false},{passive:true});
  ctl.enableKeys=false;cv.addEventListener('keydown',e=>{if(walk.on)return;const s={ArrowLeft:-.08,ArrowRight:.08}[e.key],z={'+':.88,'=':.88,'-':1.14}[e.key];if(!s&&!z)return;e.preventDefault();const o=cam.position.clone().sub(ctl.target);s?o.applyAxisAngle(V(0,1,0),s):o.multiplyScalar(z);cam.position.copy(ctl.target).add(o)});
  $('comp').onclick=()=>{stopTour();pick(null,false);api.home()};
  function size(){W=stage.clientWidth;Hh=stage.clientHeight;if(!W||!Hh)return;ren.setPixelRatio(Math.min(devicePixelRatio||1,W<700?1.75:2));ren.setSize(W,Hh,false);cam.aspect=W/Hh;walk.on?walk.lens():cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(size);ro.observe(stage);size();{const[p,t]=homeView();cam.position.copy(p);ctl.target.copy(t)}
  document.fonts?.ready.then(()=>{if(!walk.on)H.forEach(h=>h.w=h.el.offsetWidth)});
  // Relief des fenêtres : une maison construite par image, visible seulement de près
  function near3(){let done=0;for(const h of H){if(!h.g||!h.mid)continue;const d=Math.hypot(cam.position.x-h.mid.x,cam.position.y-h.mid.y,cam.position.z-h.mid.z)-h.size/2,on=d<(innerWidth<700?70:120);if(on&&!h.w3){if(done&&!window.__still)continue;done=1;h.w3=[relief(h.g)];if(h.ext)h.w3.push(relief(h.ext))}if(h.w3)for(const r of h.w3)r.visible=on}}
  let last=performance.now();
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;step(dt)}
  function step(dt){
    if(walk.on)walk.step(dt);else if(fly){fly.t=Math.min(1,fly.t+dt*1000/fly.ms);const e=fly.t<.5?4*fly.t**3:1-((-2*fly.t+2)**3)/2;cam.position.lerpVectors(fly.a,fly.b,e);ctl.target.lerpVectors(fly.c,fly.d,e);if(fly.t>=1)fly=null}
    else if(spin){const o=cam.position.clone().sub(ctl.target).applyAxisAngle(V(0,1,0),dt*.09);cam.position.copy(ctl.target).add(o)}
    if(!walk.on){ctl.update();if(ctl.target.length()>750)ctl.target.setLength(750);ctl.target.y=Math.max(alt(ctl.target.x,ctl.target.z),ctl.target.y);{const f=alt(cam.position.x,cam.position.z)+2.5;if(Math.abs(cam.position.z)<400&&cam.position.y<f)cam.position.y=f}}
    if(!calm)mv(dt);grow(dt);near3();const f=hint2();ren.render(sc,cam);labels(f);plan.draw();
    // Le haut du plan est au sud ; le nord réel est décalé d’environ 18° par rapport au boulevard
    $('needle').setAttribute('transform',`rotate(${(180+Math.atan2(cam.position.x-ctl.target.x,cam.position.z-ctl.target.z)*180/Math.PI+18).toFixed(1)})`)}
  api.plan=plan;api.alt=alt;api.step=step;api.cam=cam;api.ctl=ctl;api.info=ren.info;api.night();$('msg').hidden=true;
  if(!window.__still)ren.setAnimationLoop(frame);
  return api;
}
st.night=dark();
if(st.night){document.documentElement.classList.add('night');$('sun').textContent='Jour'}
year(2026);card();
requestAnimationFrame(()=>setTimeout(()=>{
  (async()=>{if(!window.THREE)throw Error('three');G=await start3D();if(st.sel)G.pick(st.sel);window.maquette=G;window.__dt=loadDT().then(()=>{window.__dtok=1;G.redraw&&G.redraw()})})().catch(e=>{console.error(e);$('msg').hidden=false;$('msg').textContent='La vue 3D n’a pas pu démarrer dans ce navigateur. La liste des maisons reste consultable.'})
},30));
