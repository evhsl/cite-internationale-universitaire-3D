/* ---------- Promenade à hauteur de piéton ---------- */
function makeWalk({W,cam,ctl,cv,alt,D,TR,plant,ren,sun,sc,hits,ring,PK,marks}){
  const EYE=1.7,N=W.n.length/2,adj=Array.from({length:N},()=>[]),nx=i=>W.n[i*2],nz=i=>W.n[i*2+1];
  for(let i=0;i<W.e.length;i+=2){const a=W.e[i],b=W.e[i+1],d=Math.hypot(nx(a)-nx(b),nz(a)-nz(b));adj[a].push([b,d]);adj[b].push([a,d])}
  const[PX0,PX1,PZ0,PZ1]=D.plate,Q=2,GW=(PX1-PX0)*Q,GH=(PZ1-PZ0)*Q;let solid=null,fence=null,pathTree=null;
  const w={on:false,to:null,at:null,auto:false};let x=0,z=0,y=0,yaw=0,pitch=0,run=null,free=false,intro=null,wait=0,shx=1e9,shz=0,vis=new Set(),tick=0;
  const keys=new Set(),joy={x:0,y:0},near=(X,Z)=>{let b=0,m=1e9;for(let i=0;i<N;i++){const d=(nx(i)-X)**2+(nz(i)-Z)**2;if(d<m){m=d;b=i}}return b};
  /* Emprise des bâtiments, pour ne pas traverser les murs */
  function grid(){const[c,g]=cvs(GW,GH);g.scale(Q,Q);g.translate(-PX0,-PZ0);g.fillStyle=g.strokeStyle='#fff';g.lineWidth=2;g.lineJoin='round';
    const poly=P=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()};
    for(const L of Object.values(D.P))for(const q of L)if(q.k==='r'){const a=Math.cos(q.a),b=Math.sin(q.a);poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{u*=q.w/2;v*=q.d/2;return[q.c[0]+u*a-v*b,q.c[1]+u*b+v*a]}))}else poly(q.o);
    D.ctx.forEach(q=>poly(q.o));
    // Murs, colonnes et avancées réellement construits, à hauteur de corps
    g.lineWidth=1.7;for(const o of hits){const h=o.userData.h,P=o.geometry.attributes.position,X=h.g.position.x,Z=h.g.position.z;g.beginPath();for(let i=0;i<P.count;i+=3){const a=P.getY(i),b=P.getY(i+1),c=P.getY(i+2);if(Math.min(a,b,c)>2||Math.max(a,b,c)<.7)continue;g.moveTo(P.getX(i)+X,P.getZ(i)+Z);g.lineTo(P.getX(i+1)+X,P.getZ(i+1)+Z);g.lineTo(P.getX(i+2)+X,P.getZ(i+2)+Z)}g.stroke()}
    const d=g.getImageData(0,0,GW,GH).data;solid=new Uint8Array(GW*GH);for(let i=0;i<solid.length;i++)solid[i]=d[i*4+3]>110?1:0;
    // Haies, murets et clôtures ; les allées, les portails et les accès aux arrêts restent ouverts
    if(!PK)return;const[c2,f]=cvs(GW,GH);f.scale(Q,Q);f.translate(-PX0,-PZ0);f.strokeStyle='#fff';f.lineJoin='round';const ln=(P,lw)=>{f.lineWidth=lw;f.beginPath();P.forEach((p,i)=>i?f.lineTo(p[0],p[1]):f.moveTo(p[0],p[1]));f.stroke()};
    PK.h.forEach(q=>ln(q[1],q[0]<.8?.8:1.3));PK.f.forEach(q=>ln(q[1],1));PK.w.forEach(P=>ln(P,1.1));f.globalCompositeOperation='destination-out';
    for(let i=0;i<W.e.length;i+=2)ln([[nx(W.e[i]),nz(W.e[i])],[nx(W.e[i+1]),nz(W.e[i+1])]],2);for(const q of Object.values(W.s))ln([[q[0],q[1]],[nx(q[2]),nz(q[2])]],2);for(const p of PK.g){f.beginPath();f.arc(p[0],p[1],1.8,0,7);f.fill()}
    const e=f.getImageData(0,0,GW,GH).data;fence=new Uint8Array(GW*GH);for(let i=0;i<fence.length;i++)fence[i]=e[i*4+3]>110?1:0}
  const wall=(X,Z)=>{const i=(X-PX0)*Q|0,j=(Z-PZ0)*Q|0;return X<PX0+4||X>PX1-4||Z<PZ0+4||Z>PZ1-4||!!solid[j*GW+i]};
  const hit=(X,Z)=>wall(X,Z)||!!fence&&!!fence[((Z-PZ0)*Q|0)*GW+((X-PX0)*Q|0)];
  const nearC=(X,Z)=>{const L=[];for(let i=0;i<N;i++){const d=(nx(i)-X)**2+(nz(i)-Z)**2;if(d<1600)L.push([d,i])}L.sort((a,b)=>a[0]-b[0]);for(const[,i]of L.slice(0,14))if(clear(nx(i),nz(i),X,Z))return i;return -1};
  const clear=(a,b,c,d)=>{const l=Math.hypot(c-a,d-b),n=Math.ceil(l*2);for(let i=1;i<=n;i++)if(hit(a+(c-a)*i/n,b+(d-b)*i/n))return false;return true};
  function route(s,t){const dist=new Float64Array(N).fill(1e9),prev=new Int32Array(N).fill(-1),done=new Uint8Array(N),hp=[[0,s]];dist[s]=0;
    const up=i=>{while(i){const p=(i-1)>>1;if(hp[p][0]<=hp[i][0])break;[hp[p],hp[i]]=[hp[i],hp[p]];i=p}},pop=()=>{const r=hp[0],e=hp.pop();if(hp.length){hp[0]=e;let i=0;for(;;){let c=2*i+1;if(c>=hp.length)break;if(c+1<hp.length&&hp[c+1][0]<hp[c][0])c++;if(hp[i][0]<=hp[c][0])break;[hp[i],hp[c]]=[hp[c],hp[i]];i=c}}return r};
    while(hp.length){const[d,i]=pop();if(done[i])continue;done[i]=1;if(i===t)break;for(const[j,l]of adj[i])if(d+l<dist[j]){dist[j]=d+l;prev[j]=i;hp.push([d+l,j]);up(hp.length-1)}}
    const r=[];for(let i=t;i>=0;i=prev[i])r.push([nx(i),nz(i)]);return r.reverse()}
  function start(P,look){for(let k=0;k<2;k++){const R=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];R.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}R.push(P[P.length-1]);P=R}
    const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const len=L[L.length-1];
    if(len<.3){run=null;marks.path();return}run={P,L,len,s:0,v:0,max:Math.max(look?6:3.4,len/17),look};free=false;marks.path(P,L)}
  const along=s=>{const{P,L}=run;let i=1;while(i<L.length-1&&L[i]<s)i++;const t=Math.min(1,Math.max(0,(s-L[i-1])/(L[i]-L[i-1]||1)));return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t]};
  const aim=h=>{const q=W.s[h.s],dx=q[3]-x,dz=q[4]-z,d=Math.hypot(dx,dz);return[Math.atan2(-dx,-dz),Math.atan2(h.y+Math.min(h.top,30)*.44-y,Math.max(10,d))]};
  const turn=(a,b,k)=>a+((((b-a)%6.28319)+9.42478)%6.28319-3.14159)*k;
  /* Arbres : on dégage les allées et l'axe de vue vers la maison visée */
  function thin(h){if(!pathTree)pathTree=TR.map(([a,b,H,r])=>{const R=H<5?r*.8+.5:.8;for(let i=0;i<W.e.length;i+=2){const p=W.e[i],q=W.e[i+1],X=nx(p),Z=nz(p),u=nx(q)-X,v=nz(q)-Z;if(Math.abs(X-a)>14+R||Math.abs(Z-b)>14+R)continue;const t=Math.max(0,Math.min(1,((a-X)*u+(b-Z)*v)/(u*u+v*v||1)));if((X+u*t-a)**2+(Z+v*t-b)**2<R*R)return true}return false});
    const q=h&&W.s[h.s],u=q&&q[3]-q[0],v=q&&q[4]-q[1],l=q&&Math.hypot(u,v),half=q&&Math.min(26,h.size*.42);
    plant(null,(a,b,r,i)=>{if(pathTree[i])return true;if(!q)return false;const t=((a-q[0])*u+(b-q[1])*v)/l,s=Math.abs((a-q[0])*v-(b-q[1])*u)/l;return t>-r-1&&t<l&&s<r*.7+half*Math.max(0,t)/l})}
  function shade(force){if(!force&&Math.hypot(x-shx,z-shz)<38)return;shx=x;shz=z;const g=alt(x,z);sun.target.position.set(x,g,z);sun.position.set(x+282,g+312,z+156);sun.target.updateMatrixWorld();Object.assign(sun.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:40,far:760});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.14;sun.shadow.bias=-.0004;ren.shadowMap.needsUpdate=true}
  function lens(){cam.fov=cam.aspect<.9?72:cam.aspect<1.3?64:56;cam.updateProjectionMatrix()}
  w.lens=lens;
  const bar=()=>{const h=w.to||w.at;$('wt').textContent=w.to?'En route':h?'Vous êtes devant':'Promenade libre';$('wn').textContent=h?h.n:'Parc de la Cité';const d=w.to&&run?Math.round((run.len-run.s)/5)*5:0;$('wd').textContent=d>4?'· '+d+' m':w.to?'':'· '+seen.size+(seen.size>1?' vues sur ':' vue sur ')+H.length;const n=w.next(1);$('wx').textContent=n.l;$('wy').textContent=w.dist(n)+' m'};
  w.dist=h=>{const q=W.s[h.s],d=Math.hypot(q[0]-x,q[1]-z);return d<100?Math.round(d/5)*5:Math.round(d/10)*10};
  w.left=()=>{if(!run)return[];const R=[[x,z]];for(let i=0;i<run.L.length;i++)if(run.L[i]>run.s)R.push(run.P[i]);return R};
  const reach=(X,Z)=>{if(hit(X,Z))return null;if(clear(x,z,X,Z))return[[x,z],[X,Z]];const n=nearC(X,Z);if(n<0)return null;const m=nearC(x,z);return[[x,z],...route(m<0?near(x,z):m,n),[X,Z]]};
  w.to2=(X,Z)=>{const R=reach(X,Z);if(!R)return false;cut();free=false;if(calm||window.__still){x=X;z=Z;y=alt(x,z)+EYE;bar();return true}start(R);bar();return true};
  const aimAt=e=>{const r=cv.getBoundingClientRect();nd.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);rc.setFromCamera(nd,cam);let gr=0;const o=rc.ray.origin,q=rc.ray.direction;for(let t=1;t<160;t+=.4)if(o.y+q.y*t<alt(o.x+q.x*t,o.z+q.z*t)){gr=t;break}const b=rc.intersectObjects(hits.filter(o=>o.userData.h.k>.6),false)[0];if(b&&(!gr||b.distance<gr))return{h:b.object.userData.h};if(!gr)return{};const p=[o.x+q.x*gr,o.z+q.z*gr];return{h:marks.stopAt(p),p}};
  let cp=null;const hover=()=>{const a=aimAt(cp);w.over=a.h||null;if(a.h||!a.p){marks.cursor(null);cv.style.cursor=a.h?'pointer':'';return}const p=a.p,ok=!hit(p[0],p[1])&&(clear(x,z,p[0],p[1])||nearC(p[0],p[1])>=0);marks.cursor(p,ok,x,z);cv.style.cursor=ok?'pointer':'not-allowed'};
  let hvT=0;cv.addEventListener('pointermove',e=>{if(!w.on||e.pointerType==='touch')return;cp={clientX:e.clientX,clientY:e.clientY};if(dn){marks.cursor(null);return}if(performance.now()-hvT<50)return;hvT=performance.now();hover()});
  cv.addEventListener('pointerleave',()=>{cp=null;w.over=null;marks.cursor(null)});
  w.enter=h=>{if(!solid)grid();w.on=true;marks.grp.visible=true;marks.path();h=h||byId[W.o[0]];see(h);const q=W.s[h.s];x=q[0];z=q[1];y=alt(x,z)+EYE;run=null;free=false;keys.clear();ctl.enabled=false;ring.visible=false;w.at=h;w.to=null;[yaw,pitch]=aim(h);thin(h);shade(true);
    const p=cam.position.clone(),r=cam.quaternion.clone(),f0=cam.fov;lens();const f1=cam.fov;cam.rotation.order='YXZ';if(!calm&&!window.__still)intro={p,r,f0,f1,t:0};else{cam.near=.35;cam.far=2600;cam.updateProjectionMatrix()}
    document.body.classList.add('walk');bar();pose()};
  w.exit=()=>{if(!w.on)return;w.on=false;w.auto=false;marks.grp.visible=false;intro=run=null;keys.clear();document.body.classList.remove('walk');ctl.enabled=true;cam.fov=32;cam.near=8;cam.far=5000;cam.rotation.order='XYZ';cam.updateProjectionMatrix();
    sun.position.set(470,520,260);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld();Object.assign(sun.shadow.camera,{left:-680,right:680,top:480,bottom:-480,near:50,far:1700});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.7;sun.shadow.bias=-.0006;plant(st.sel);
    ctl.target.set(x,alt(x,z),z);cam.position.set(x-Math.sin(yaw)*-60,y+60,z+Math.cos(yaw)*60)};
  w.go=h=>{const q=W.s[h.s];w.to=h;w.at=null;intro=null;tick=0;wait=0;thin(h);if(calm||window.__still){x=q[0];z=q[1];arrive();shade();pose();return}
    const c0=nearC(x,z),s=c0<0?near(x,z):c0,R=clear(x,z,q[0],q[1])&&Math.hypot(q[0]-x,q[1]-z)<45?[]:route(s,q[2]);start([[x,z],...R,[q[0],q[1]]],h);if(!run)arrive();bar()};
  function arrive(){w.at=w.to;w.to=null;run=null;marks.path();see(w.at);tick=0;if(w.at){const[a,b]=aim(w.at);if(calm||window.__still){y=alt(x,z)+EYE;[yaw,pitch]=aim(w.at)}else if(!free)w.settle=[a,b]}wait=0;bar()}
  w.next=d=>{const o=W.o,h=w.to||w.at||byId[near2()];return byId[o[(o.indexOf(h.s)+d+o.length)%o.length]]};
  const near2=()=>W.o.reduce((a,b)=>Math.hypot(W.s[b][0]-x,W.s[b][1]-z)<Math.hypot(W.s[a][0]-x,W.s[a][1]-z)?b:a);
  const cut=()=>{if(run||w.to){run=null;w.to=null;marks.path()}w.at=null;w.settle=null;if(w.auto)stopTour();bar()};
  function pose(){cam.position.set(x,y,z);cam.rotation.set(pitch,yaw,0,'YXZ');ctl.target.set(x-Math.sin(yaw)*8,y,z-Math.cos(yaw)*8)}
  w.step=dt=>{
    if(intro){intro.t=Math.min(1,intro.t+dt/1.9);const e=intro.t<.5?4*intro.t**3:1-((-2*intro.t+2)**3)/2;pose();const p=cam.position.clone(),r=cam.quaternion.clone();cam.position.lerpVectors(intro.p,p,e);cam.quaternion.slerpQuaternions(intro.r,r,e);cam.fov=intro.f0+(intro.f1-intro.f0)*e;cam.near=intro.t<1?Math.max(.35,8*(1-e)):.35;cam.far=intro.t<1?5000:2600;cam.updateProjectionMatrix();if(intro.t>=1)intro=null;return}
    const K=(...c)=>c.some(k=>keys.has(k))?1:0,fw=K('KeyW','ArrowUp')-K('KeyS','ArrowDown')-joy.y,sd=K('KeyD')-K('KeyA'),tn=K('ArrowLeft')-K('ArrowRight')-joy.x*.9;
    if(tn){yaw+=tn*dt*1.5;free=true;w.settle=null}
    if(Math.abs(fw)>.08||sd){if(run||w.to||w.at)cut();const v=(keys.has('ShiftLeft')||keys.has('ShiftRight')?9:4)*dt,s=Math.sin(yaw),c=Math.cos(yaw),dx=(-s*fw+c*sd)*v,dz=(-c*fw-s*sd)*v;const stuck=hit(x,z);if(stuck||!hit(x+dx,z+dz)){x+=dx;z+=dz}else if(!hit(x+dx,z))x+=dx;else if(!hit(x,z+dz))z+=dz;x=Math.max(PX0+5,Math.min(PX1-5,x));z=Math.max(PZ0+5,Math.min(PZ1-5,z));if(!fw&&!sd)0;pitch*=1-Math.min(1,dt*.8)}
    else if(run){const left=run.len-run.s;run.v+=(Math.min(run.max,.5+left*1.1)-run.v)*Math.min(1,dt*2.2);run.s=Math.min(run.len,run.s+run.v*dt);[x,z]=along(run.s);
      if(!free){const a=along(Math.min(run.len,run.s+Math.max(7,run.v*.9)));let ty=Math.hypot(a[0]-x,a[1]-z)>.6?Math.atan2(x-a[0],z-a[1]):yaw,tp=.03;if(run.look&&left<28){const[b,c]=aim(run.look),k=1-left/28;ty=turn(ty,b,k);tp+=(c-tp)*k}const k=1-Math.exp(-dt*3.2);yaw=turn(yaw,ty,k);pitch+=(tp-pitch)*k}
      if(run.len-run.s<.12)w.to?arrive():(run=null,marks.path(),bar());if((tick&7)===0)bar()}
    if(w.settle){const k=1-Math.exp(-dt*3.5);yaw=turn(yaw,w.settle[0],k);pitch+=(w.settle[1]-pitch)*k;if(Math.abs(pitch-w.settle[1])<.003)w.settle=null}
    if(w.auto&&w.at&&!run){wait+=dt;if(wait>5.5){wait=0;pick(w.next(1))}}
    if(run)marks.walked(run.s);if(tick%8===0){marks.stops(x,z,w.to);if(!run)bar();if(cp&&!dn)hover()}
    y+=(alt(x,z)+EYE-y)*Math.min(1,dt*9);shade();pose();
    if(tick++%8===0){vis=new Set();for(const h of H){const dx=h.mid.x-x,dz=h.mid.z-z,d=Math.hypot(dx,dz);if(h.k<.6||d>130+h.size/2)continue;let ok=true;for(let t=2;t<d;t+=1){const X=x+dx*t/d,Z=z+dz*t/d;if(wall(X,Z)){ok=D.P[h.s].some(q=>inP(q,X+dx/d*1.5,Z+dz/d*1.5,-5));break}}if(ok)vis.add(h)}}};
  w.sees=h=>vis.has(h);
  /* Regard au doigt ou à la souris, clic au sol pour avancer */
  let dn=null;const rc=new T.Raycaster(),nd=new T.Vector2();
  cv.addEventListener('pointerdown',e=>{if(!w.on||dn)return;dn={id:e.pointerId,x:e.clientX,y:e.clientY,X:e.clientX,Y:e.clientY};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!w.on||!dn||e.pointerId!==dn.id)return;const k=cam.fov/cv.clientHeight*.0175*1.15;if(Math.hypot(e.clientX-dn.X,e.clientY-dn.Y)>6)free=true;if(free){w.settle=null;yaw+=(e.clientX-dn.x)*k;pitch=Math.max(-1.1,Math.min(1.25,pitch+(e.clientY-dn.y)*k))}dn.x=e.clientX;dn.y=e.clientY});
  cv.addEventListener('pointercancel',()=>dn=null);
  cv.addEventListener('pointerup',e=>{if(!w.on||!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(Math.hypot(e.clientX-d.X,e.clientY-d.Y)>6)return;const a=aimAt(e);if(a.h){pick(a.h);return}if(!a.p)return;if(!w.to2(a.p[0],a.p[1])){marks.cursor(a.p,false,x,z);clearTimeout(noT);if(e.pointerType==='touch')noT=setTimeout(()=>marks.cursor(null),900)}});let noT=0;
  cv.addEventListener('wheel',e=>{if(!w.on)return;e.preventDefault();const s=e.deltaY<0?1:-1,X=x-Math.sin(yaw)*s,Z=z-Math.cos(yaw)*s;if(!hit(X,Z)){if(run||w.to||w.at)cut();x=X;z=Z}},{passive:false});
  const MV=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'];
  addEventListener('keydown',e=>{if(!w.on||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Escape'){$('walkb').click();return}if(MV.includes(e.code)){keys.add(e.code);if(e.code.startsWith('Arrow'))e.preventDefault()}});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
  /* Manette tactile */
  const pad=$('pad'),kn=$('knob');let pid=null;const mv=e=>{const r=pad.getBoundingClientRect();let a=(e.clientX-r.left-r.width/2)/(r.width/2),b=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.max(1,Math.hypot(a,b));a/=l;b/=l;joy.x=Math.abs(a)>.18?a:0;joy.y=Math.abs(b)>.12?b:0;kn.style.transform=`translate(${a*32}px,${b*32}px)`},off=()=>{pid=null;joy.x=joy.y=0;kn.style.transform=''};
  pad.addEventListener('pointerdown',e=>{pid=e.pointerId;pad.setPointerCapture(pid);mv(e);e.preventDefault()});pad.addEventListener('pointermove',e=>{if(e.pointerId===pid)mv(e)});pad.addEventListener('pointerup',off);pad.addEventListener('pointercancel',off);
  sc.add(sun.target);w.state=()=>({x,z,y,yaw,pitch,run:!!run,at:w.at&&w.at.s,to:w.to&&w.to.s});w.put=(X,Z,a,b)=>{x=X;z=Z;y=alt(X,Z)+EYE;yaw=a;pitch=b||0;run=null;w.settle=null;shade(true);pose()};
  return w}
