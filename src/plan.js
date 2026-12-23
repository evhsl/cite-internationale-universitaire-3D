/* ---------- Repères : maisons déjà vues, mini-carte ---------- */
const seen=new Set();try{JSON.parse(localStorage.getItem('ciup-vues')||'[]').forEach(s=>byId[s]&&seen.add(s))}catch(e){}
function see(h){if(!h||seen.has(h.s))return;seen.add(h.s);try{localStorage.setItem('ciup-vues',JSON.stringify([...seen]))}catch(e){}}
function makePlan({D,W,PK,cam,ctl,alt,walk,over,flyTo}){
  const box=$('plan'),cv=$('pc'),g=cv.getContext('2d'),X0=-582,X1=570,Z0=-386,Z1=86;let base=null,key='',w=0,h=0,s=1,hov=null,open=innerWidth>=900,n=0;
  const px=x=>(X1-x)*s,py=z=>(Z1-z)*s,css=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim();
  const foot={};for(const[k,L]of Object.entries(D.P))foot[k]=L.map(q=>q.k==='r'?[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const a=Math.cos(q.a),b=Math.sin(q.a);u*=q.w/2;v*=q.d/2;return[q.c[0]+u*a-v*b,q.c[1]+u*b+v*a]}):q.o);
  const mid={};for(const[k,L]of Object.entries(foot)){let b=0;for(const P of L){let a=0,x=0,z=0;for(let i=0,j=P.length-1;i<P.length;j=i++){const f=P[j][0]*P[i][1]-P[i][0]*P[j][1];a+=f;x+=(P[j][0]+P[i][0])*f;z+=(P[j][1]+P[i][1])*f}if(Math.abs(a)>b){b=Math.abs(a);mid[k]=[x/(3*a),z/(3*a)]}}}
  const poly=(c,P)=>{P.forEach((p,i)=>i?c.lineTo(px(p[0]),py(p[1])):c.moveTo(px(p[0]),py(p[1])))};
  function layout(){const r=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;if(!w)return false;s=w/(X1-X0);h=(Z1-Z0)*s;cv.style.height=h+'px';cv.width=w*r;cv.height=h*r;g.setTransform(r,0,0,r,0,0);base=document.createElement('canvas');base.width=cv.width;base.height=cv.height;const c=base.getContext('2d'),nt=st.night;c.setTransform(r,0,0,r,0,0);
    c.fillStyle=nt?'#1b3530':'#d3e2bd';c.fillRect(0,0,w,h);c.lineJoin=c.lineCap='round';
    const line=(L,lw,col)=>{c.lineWidth=Math.max(1,lw*s);c.strokeStyle=col;c.beginPath();L.forEach(P=>poly(c,P));c.stroke()};
    line(D.paths.jour,20,nt?'#41506f':'#b9bfc3');line(D.paths.peri,17,nt?'#41506f':'#aab1b6');
    c.fillStyle=nt?'#2c3b57':'#c9cdc6';c.beginPath();D.ctx.forEach(q=>{poly(c,q.o);c.closePath()});c.fill();
    c.lineWidth=Math.max(1.1,4*s);c.strokeStyle=nt?'#6d7fa0':'#fff';c.beginPath();for(let i=0;i<W.e.length;i+=2){const a=W.e[i]*2,b=W.e[i+1]*2;c.moveTo(px(W.n[a]),py(W.n[a+1]));c.lineTo(px(W.n[b]),py(W.n[b+1]))}c.stroke();return true}
  function at(e){const r=cv.getBoundingClientRect();return[X1-(e.clientX-r.left)/s,Z1-(e.clientY-r.top)/s]}
  function house([x,z]){let b=null,m=(matchMedia('(pointer:coarse)').matches?16:9)/s;for(const q of H){for(const P of foot[q.s]){let inn=false,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j];if(a[1]>z!==c[1]>z&&x<(c[0]-a[0])*(z-a[1])/(c[1]-a[1])+a[0])inn=!inn;const u=c[0]-a[0],v=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));d=Math.min(d,Math.hypot(a[0]+u*t-x,a[1]+v*t-z))}if(inn)d=0;if(d<m){m=d;b=q}}}return b}
  const say=()=>{const q=hov||over();$('ps').textContent=q?q.l+(q.k<.6?(q.a>2026?', ouvre en ':', construite en ')+q.a:walk.on?' · '+walk.dist(q)+' m':' · '+q.a):seen.size+(seen.size>1?' maisons vues sur ':' maison vue sur ')+H.length};
  cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;hov=house(at(e));api.hov=hov;cv.style.cursor='pointer'});
  cv.addEventListener('pointerleave',()=>{hov=null;api.hov=null});
  cv.addEventListener('click',e=>{const p=at(e),q=house(p);stopTour();if(q)pick(q);else if(walk.on)walk.to2(p[0],p[1]);else flyTo(p[0],p[1]);if(innerWidth<900&&q){open=false;show()}});
  function show(){box.classList.toggle('shut',!open);$('pt').setAttribute('aria-expanded',open);$('pt').setAttribute('aria-label',open?'Replier le plan':'Ouvrir le plan');key=''}
  $('pt').onclick=()=>{open=!open;if(open)hint(false);show()};$('pz').onclick=()=>{const b=box.classList.toggle('big');$('pz').setAttribute('aria-label',b?'Réduire le plan':'Agrandir le plan');key=''};
  const rc=new T.Raycaster(),v2=new T.Vector2();
  function draw(){if(n++%3&&!window.__still)return;say();if(!open)return;const k=[cv.clientWidth,st.night].join();if(k!==key){if(!layout())return;key=k}
    const A=css('--acc'),I=css('--ink'),B=css('--bg'),nt=st.night;g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);g.restore();g.lineJoin=g.lineCap='round';
    const cur=st.sel,ov=hov||over();
    for(const q of H){const on=q===cur,hv=q===ov;if(q.k<.6){g.beginPath();foot[q.s].forEach(P=>{poly(g,P);g.closePath()});g.lineWidth=1.3;g.strokeStyle=I;g.setLineDash([2.5,2]);g.stroke();g.setLineDash([]);continue}g.beginPath();foot[q.s].forEach(P=>{poly(g,P);g.closePath()});g.fillStyle=on?A:seen.has(q.s)?(nt?'#a9b5cb':'#6f8291'):(nt?'#f1f4fa':'#14293a');if(on||hv){g.lineWidth=on?3.5:3;g.strokeStyle=on?B:A;g.stroke()}g.fill()}
    if(walk.on){pins(cur,ov,A,I,B,nt);const p=walk.state(),R=walk.left();if(R.length>1){g.beginPath();poly(g,R);g.lineWidth=5;g.strokeStyle=B;g.stroke();g.lineWidth=2.5;g.strokeStyle=A;g.setLineDash([4,4.5]);g.stroke();g.setLineDash([])}
      const x=px(p.x),y=py(p.z),a=Math.atan2(Math.cos(p.yaw),Math.sin(p.yaw)),r=Math.max(26,w*.09),hf=Math.atan(Math.tan(cam.fov*.00873)*cam.aspect),G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,A+'cc');G.addColorStop(1,A+'00');g.fillStyle=G;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a-hf,a+hf);g.closePath();g.fill();g.beginPath();g.arc(x,y,5.5,0,7);g.fillStyle=A;g.fill();g.lineWidth=2.5;g.strokeStyle='#fff';g.stroke()}
    else{const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(c=>{v2.set(...c);rc.setFromCamera(v2,cam);const o=rc.ray.origin,d=rc.ray.direction,t=d.y<-.02?Math.min(1500,(ctl.target.y-o.y)/d.y):1500;return[o.x+d.x*t,o.z+d.z*t]});g.beginPath();poly(g,P);g.closePath();g.fillStyle=nt?'#ffffff1c':'#ffffff52';g.fill();g.lineWidth=2;g.strokeStyle=A;g.stroke()}
    if(!walk.on)pins(cur,ov,A,I,B,nt)}
  // Un point par maison : aucune ne se perd dans le plan ; les noms viennent avec le plan agrandi
  function pins(cur,ov,A,I,B,nt){const big=box.classList.contains('big')&&w>520,r=big?5:3.4,L=[...H].sort((a,b)=>(a===cur||a===ov?1:0)-(b===cur||b===ov?1:0)),used=[];
    for(const q of L){const[x,z]=mid[q.s],X=px(x),Y=py(z),R=q===cur||q===ov?r+1.8:r;g.beginPath();g.arc(X,Y,R,0,7);g.fillStyle=q===cur?A:q.k<.6?B:seen.has(q.s)?(nt?'#a9b5cb':'#6f8291'):I;g.fill();g.lineWidth=q.k<.6?1.6:1.5;g.strokeStyle=q.k<.6?I:B;g.stroke();used.push([X-R,Y-R,X+R,Y+R])}
    if(!big)return;const rest=[];api.named=new Set();g.font='600 12.5px Jost,Futura,"Century Gothic",sans-serif';g.textBaseline='middle';
    for(const q of L.reverse()){const t=q.l.split(',')[0],m=g.measureText(t).width,[x,z]=mid[q.s],X=px(x),Y=py(z),o=r+4;for(const[a,b]of[[X+o,Y],[X-o-m,Y],[X-m/2,Y-13],[X-m/2,Y+14],[X+o-2,Y-11],[X-o-m+2,Y-11],[X+o-2,Y+12],[X-o-m+2,Y+12],[X-m/2,Y-25],[X-m/2,Y+26]]){const c=[a-2,b-7,a+m+2,b+7];if(c[0]<2||c[1]<2||c[2]>w-2||c[3]>h-2||used.some(u=>u[0]<c[2]&&c[0]<u[2]&&u[1]<c[3]&&c[1]<u[3]))continue;used.push(c);g.lineWidth=3.5;g.strokeStyle=nt?'#14213ce6':'#fffffff0';g.strokeText(t,a,b);g.fillStyle=q===cur||q===ov?A:I;g.fillText(t,a,b);api.named.add(q.s);break}if(!api.named.has(q.s))rest.push([q,t,m,X,Y])}
    // Quartiers serrés : nom écarté, relié par un trait
    for(const[q,t,m,X,Y]of rest){let ok=0;for(let d=24;d<150&&!ok;d+=7)for(let k=0;k<16&&!ok;k++){const u=k*.3927,a=X+Math.cos(u)*(d+m/2)-m/2,b=Y+Math.sin(u)*d,c=[a-2,b-7,a+m+2,b+7];if(c[0]<2||c[1]<2||c[2]>w-2||c[3]>h-2||used.some(v=>v[0]<c[2]&&c[0]<v[2]&&v[1]<c[3]&&c[1]<v[3]))continue;ok=1;used.push(c);api.named.add(q.s);const ex=Math.max(a,Math.min(a+m,X)),ey=b+(Y>b?7:-7);g.lineWidth=1.2;g.strokeStyle=q===cur||q===ov?A:I;g.beginPath();g.moveTo(X,Y);g.lineTo(ex,ey);g.stroke();g.lineWidth=3.5;g.strokeStyle=nt?'#14213ce6':'#fffffff0';g.strokeText(t,a,b);g.fillStyle=q===cur||q===ov?A:I;g.fillText(t,a,b)}}}
  const api={draw,hov:null};show();return api}

/* ---------- Repères posés au sol pendant la promenade ---------- */
function makeMarks({sc,alt,W}){
  const cvT=(f,n=128)=>{const[c,g]=cvs(n);g.translate(n/2,n/2);g.scale(n/128,n/128);g.lineCap=g.lineJoin='round';f(g);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
  const mat=(map,o={})=>new T.MeshBasicMaterial(Object.assign({map,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4},o));
  const ring=(g,r,lw,c)=>{g.beginPath();g.arc(0,0,r,0,7);g.lineWidth=lw;g.strokeStyle=c;g.stroke()};
  const go=mat(cvT(g=>{ring(g,50,15,'#14293a66');ring(g,50,9,'#fff');g.fillStyle='#ffffff30';g.beginPath();g.arc(0,0,46,0,7);g.fill();for(const[w,c]of[[17,'#14293a66'],[11,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-20,11);g.lineTo(0,-12);g.lineTo(20,11);g.stroke()}})),
    no=mat(cvT(g=>{ring(g,50,14,'#14293a55');ring(g,50,8,'#b9c0c5');g.lineWidth=8;g.beginPath();g.moveTo(-34,34);g.lineTo(34,-34);g.stroke()})),
    todo=mat(cvT(g=>{ring(g,50,15,'#14293a66');ring(g,50,9,'#fff');g.fillStyle='#ffffff38';g.beginPath();g.arc(0,0,46,0,7);g.fill()})),
    done=mat(cvT(g=>{g.fillStyle='#ffffffd9';g.beginPath();g.arc(0,0,54,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#14293a';g.beginPath();g.moveTo(-21,2);g.lineTo(-5,18);g.lineTo(23,-16);g.stroke()})),
    dest=mat(cvT(g=>{ring(g,50,17,'#ffffffb0');ring(g,50,10,'#e8401c');g.fillStyle='#e8401c';g.beginPath();g.arc(0,0,22,0,7);g.fill()}));
  const geo=new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),up=new T.Vector3(0,1,0),nn=new T.Vector3(),q0=new T.Quaternion(),grp=new T.Group();grp.visible=false;sc.add(grp);
  const lay=(m,x,z,r,yaw=0,y=.07)=>{const e=Math.max(.6,r*.8);nn.set(alt(x-e,z)-alt(x+e,z),2*e,alt(x,z-e)-alt(x,z+e)).normalize();m.position.set(x,alt(x,z)+y,z);m.quaternion.setFromUnitVectors(up,nn).multiply(q0.setFromAxisAngle(up,yaw));m.scale.setScalar(r)};
  const mk=(m,o)=>{const e=new T.Mesh(geo,m);e.renderOrder=o;grp.add(e);return e},cur=mk(go,6),end=mk(dest,5),stops=H.filter(h=>W.s[h.s]).map(h=>{const q=W.s[h.s],m=mk(todo,4);lay(m,q[0],q[1],1.15);return{h,m,q}});cur.visible=end.visible=false;
  // Pointillés du trajet, du but vers le départ : ils s'effacent derrière soi
  const MX=700,o=new T.Object3D(),dash=new T.InstancedMesh(new T.PlaneGeometry(.3,.92).rotateX(-Math.PI/2),mat(cvT(g=>{g.scale(1,.33);for(const[w,c]of[[104,'#ffffffe6'],[68,'#e8401c']]){const k=w/2,v=w===104?186:166;g.fillStyle=c;g.beginPath();g.ellipse(0,-v+k*1,k,k,0,Math.PI,0);g.ellipse(0,v-k*1,k,k,0,0,Math.PI);g.closePath();g.fill()}},256),{side:T.DoubleSide}),MX);dash.count=0;dash.frustumCulled=false;dash.renderOrder=3;grp.add(dash);let len=0,gap=2,nb=0;
  return{grp,
    path(P,L){dash.count=nb=0;end.visible=false;if(!P)return;len=L[L.length-1];gap=Math.max(1.9,len/MX);let i=L.length-1;for(let s=len-1.6;s>.8&&nb<MX;s-=gap){while(i>1&&L[i-1]>s)i--;const t=(s-L[i-1])/(L[i]-L[i-1]||1),a=P[i-1],b=P[i],x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;o.position.set(x,alt(x,z)+.08,z);o.rotation.set(-Math.atan(alt(x+ux*.5,z+uz*.5)-alt(x-ux*.5,z-uz*.5)),Math.atan2(ux,uz),0,'YXZ');o.updateMatrix();dash.setMatrixAt(nb++,o.matrix)}dash.count=nb;dash.instanceMatrix.needsUpdate=true;const e=P[P.length-1];lay(end,e[0],e[1],1.1,0,.09);end.visible=true},
    walked(s){dash.count=Math.max(0,Math.min(nb,Math.floor((len-1.6-s-1.5)/gap)+1))},
    cursor(p,ok,x,z){cur.visible=!!p;if(!p)return;const d=Math.hypot(p[0]-x,p[1]-z);cur.material=ok?go:no;lay(cur,p[0],p[1],.55*Math.max(1,d/11),Math.atan2(x-p[0],z-p[1]),.1)},
    stops(x,z,to){for(const{h,m,q}of stops){const d=Math.hypot(q[0]-x,q[1]-z);m.visible=h.k>.6&&h!==to&&d>2.2&&d<170;if(!m.visible)continue;m.material=seen.has(h.s)?done:todo;m.scale.setScalar(1.15*Math.max(1,d/28))}},
    stopAt(p){let b=null,m=2.6;for(const e of stops){const d=Math.hypot(e.q[0]-p[0],e.q[1]-p[1]);if(e.m.visible&&d<Math.max(m,e.m.scale.x)){m=d;b=e.h}}return b}}}
