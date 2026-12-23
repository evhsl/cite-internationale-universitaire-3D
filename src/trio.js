/* Cambodge, Japon, Espagne : volumes relevés au laser IGN, façades d'après photos */
const sign=(g,t,x,y,z,w,o={})=>{const[c,k]=cvs(1024,96);k.fillStyle=o.c||'#5c5a54';k.font=`600 ${o.s||66}px Jost,Futura,sans-serif`;k.textAlign='center';k.fillText(t,512,72,1010);const m=new T.Mesh(new T.PlaneGeometry(w,w*96/1024),new T.MeshStandardMaterial({map:tex(c,1),transparent:true,alphaTest:.3,roughness:.9}));m.position.set(x,y,z);g.add(m);return m};
const face=(g,x,z,r)=>{const f=new T.Group();f.position.set(x,0,z);f.rotation.y=r;g.add(f);return f};
const pane=(f,x,y,w,h,s,win='glass',z=.06)=>box(f,x,z,w,.16,1,s,win,{y,h,bay:w,np:1});
Object.assign(ST,{'maison-du-cambodge':{only:[]},'maison-du-japon':{only:[]},'college-despagne':{only:['614'],s:{c:'#e2d09f',m:'stone',t:'#eee0b8'},w:'glass',par:'#d8c798',top:'#8e9294'}});

DET['maison-du-cambodge']=(p,L)=>{
  const c='#dcd6c6',s={c,m:'stone',t:'#e8e2d2',f:'#e9e5d9'},sh='#8f8a7d',w0={c,f:'#ece8dc',g:'#4a5c66'};
  const corn=(x,z,w,d,h)=>{cube(p,x,h-.55,z,w+1.1,.4,d+1.1,'#b9b2a1');cube(p,x,h-.1,z,w+2.2,.5,d+2.2,sh);cube(p,x,h+.2,z,w+1.6,.12,d+1.6,'#a3a19a')};
  const vol=(x0,x1,z0,z1,h,sides)=>{const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;box(p,x,z,w,d,1,s,'blank',{h,np:1});corn(x,z,w,d,h);for(const[k,a,b,n]of sides){const f=k==='n'?face(p,x,z1,0):k==='s'?face(p,x,z0,Math.PI):k==='e'?face(p,x0,z,-N90):face(p,x1,z,N90),l=b-a,g=l/n;for(let i=0;i<n;i++){const u=a+(i+.5)*g;for(const y of[8.2,11.1,14])if(y<h-2)if(!(k==='n'&&y<9&&Math.abs(u)<1))pane(f,u,y,g*.78,.95,w0,'glass');for(const y of[8.2,11.1,14])if(y<h-2)cube(f,u,y-.08,.12,g*.8,.12,.3,'#eee9dc');pane(f,u,3.5,g*.78,2.2,w0,'glass')}for(const y of[8.05,10.95,13.85])if(y<h-2)cube(f,(a+b)/2,y+.05,.05,l,.1,.16,'#c9c2b0')}};
  vol(-32,2.2,-305.6,-294,17,[['n',-15,15,11],['s',-10,10,7]]);
  vol(-39.8,-27.2,-339.5,-296,17,[['e',-21,21,14],['w',-21,10,10]]);
  vol(-1.4,10.2,-338.5,-296,17,[['w',-20,20,14],['e',-20,10,10]]);
  // Pavillons avancés, plus bas : murs presque aveugles et claustra verticale
  for(const q of[-1,1]){const x0=q<0?-41:-1.8,x1=q<0?-29.8:9.2,z0=-296,z1=-283.4,x=(x0+x1)/2;box(p,x,(z0+z1)/2,x1-x0,z1-z0,1,s,'blank',{h:13.6,np:1});corn(x,(z0+z1)/2,x1-x0,z1-z0,13.6);
    const f=face(p,x,z1,0);for(const y of[3.6,6.8,10])pane(f,-q*-1.2,y,2.1,1.5,w0,'glass');
    const v=face(p,q<0?x1:x0,(z0+z1)/2,q<0?N90:-N90);for(const y of[3.7,6.9,10.1])for(const u of[-2.6,.3,3.2])pane(v,u*(q<0?1:-1),y,1.9,1.7,w0,'glass');pane(v,q<0?-5:5,2.8,1.3,9.4,{c:'#777',f:'#8b887e',g:'#3d474c'},'glass');
    const o=face(p,q<0?x0:x1,(z0+z1)/2,q<0?-N90:N90);for(const y of[3.7,6.9,10.1])for(const u of[-3.4,0,3.4])pane(o,u,y,2.3,1.5,w0,'glass');
    const rx=q<0?-36:5.2;box(p,rx,-301.4,8,8,1,{c:'#cfc8b6',f:'#e8e4d8'},'band',{y:17,h:3.2,np:1});cube(p,rx,20.3,-301.4,9.6,.4,9.6,sh)}
  // Soubassement mouluré autour de la cour d'honneur
  const mould=(x,z,w,d)=>{[[0,.7,.9],[.7,.45,.35],[1.15,.4,.75],[1.55,.4,.3],[1.95,.4,.6],[2.35,.5,.95]].forEach(([y,h,o],i)=>cube(p,x,y+h/2,z,w+o,h,d+o,i%2?'#a39d8d':'#c2bbaa'))};
  mould(-26,-290.6,6.4,6);mould(-1.6-.4,-290.6,6.4,6);mould(-14,-292.4,20,2.6);
  // Entrée : trois portes vitrées, piliers, perron et gardiens de pierre
  const f=face(p,-14.9,-294,0);cube(f,0,4.85,.3,11.6,4,.3,'#4b4a44');for(const x of[-3.6,0,3.6])pane(f,x,2.9,2.7,3.6,{c:'#777',f:'#e6e3da',g:'#465860'},'glass',.42);for(const x of[-5.5,-1.8,1.8,5.5])cube(f,x,4.85,.6,.75,3.9,.75,'#e8e2d2');cube(f,0,7,.5,33.6,.35,1.1,'#d0c9b7');
  sign(f,'PAVILLON  DU  CAMBODGE',0,7.75,.12,11.6);{const[c1,k]=cvs(256),[c2,b]=cvs(256);k.fillStyle='#d3cbb7';k.fillRect(0,0,256,256);b.fillStyle='#777';b.fillRect(0,0,256,256);for(let i=0;i<46;i++){const x=20+rnd()*216,y=20+rnd()*216,r=12+rnd()*30,a=rnd()*6,e=a+1.5+rnd()*2.5;for(const[q,c,o]of[[k,'#8d8571',3],[k,'#e6dfcc',0],[b,'#fff',0]]){q.strokeStyle=c;q.lineWidth=7;q.lineCap='round';q.beginPath();q.arc(x+o,y+o,r,a,e);q.stroke()}}cube(f,0,9.62,.1,2.7,2.6,.14,new T.MeshStandardMaterial({map:tex(c1,1),bumpMap:tex(c2),bumpScale:.12,roughness:1}))}
  steps(p,-14.9,-290.9,11.4,16,'#bdb7a8');
  for(const q of[-1,1]){const g=G2(p,-14.9+q*7.4,-287.6);cube(g,0,.45,0,3.2,.9,3.6,'#c6bfad');cube(g,0,1.6,0,2.4,1.5,2.7,'#b1aa99');cube(g,0,2.5,0,2.8,.35,3.1,'#c6bfad');const m=flat('#8d8778'),b=(x,y,z,a,c,d)=>{const o=mesh(new T.SphereGeometry(1,14,10),m,g,x,y,z);o.scale.set(a,c,d)};b(0,3.6,-.1,.75,1,.6);b(0,4.8,.1,.62,.6,.58);b(0,5.35,0,.42,.35,.4);b(0,4.75,.5,.25,.2,.2);for(const k of[-1,1]){b(k*.75,3.05,.45,.35,.35,.8);b(k*.68,3.85,.3,.24,.6,.3);b(k*.45,3.35,.75,.22,.22,.5)}cyl(p,-14.9+q*15,-287,.09,11,'#e9e9e6',0,.06,8);cube(p,-14.9+q*15+.95,10,-287,1.8,1.2,.05,q>0?'#2f6fb0':'#c0272d')}
  // Cour arrière
  box(p,-14.5,-309.4,17,7,1,s,'glass',{h:5.6,par:sh,nk:1});box(p,-14,-338.4,26,6,1,s,'duo',{h:5.4,par:sh,nk:1});box(p,-13,-329.5,12,7,1,s,'band',{h:7.2,par:sh,nk:1});
};

DET['maison-du-japon']=p=>{
  const g=G2(p,-371.08,-29.26,-.7679),wc='#e4dcc0',ws={c:wc},tb='#75696b',rf=['slate','#5b6167'],gs={c:wc,f:'#3a3230',g:'#4b5a62'},R=()=>roofM(...rf),sl=RS.slate;
  // Pans de bois : bandeaux d'étage, poteaux, fenêtres par trois
  const wall=(x,z,r,W,h,groups,fh,y0=0)=>{const f=face(g,x,z,r),n=Math.round((h-y0)/fh);cube(f,-W/2+.3,(h+y0)/2,.06,.6,h-y0,.3,tb);cube(f,W/2-.3,(h+y0)/2,.06,.6,h-y0,.3,tb);
    for(const[u,w]of groups)for(const k of[-1,1])cube(f,u+k*(w/2+.25),(h+y0)/2,.05,.42,h-y0,.24,tb);
    for(let i=0;i<n;i++){cube(f,0,y0+i*fh+.35,.04,W,.75,.24,tb);for(const[u,w]of groups){pane(f,u,y0+i*fh+1.35,w,1.75,gs,'glass',.12);cube(f,u,y0+i*fh+1.2,.25,w+.5,.16,.4,'#5c5152')}}cube(f,0,h-.2,.04,W,.5,.24,tb);return f};
  const body=(x,z,w,d,h)=>box(g,x,z,w,d,1,ws,'blank',{h,np:1});
  // Toit irimoya : longs pans jusqu'à l'égout, croupe basse puis pignon. Faîtage selon z
  const iri=(x,z,r,W,L,y,h,hs,ends,ow)=>{const o=face(g,x,z,r);o.position.y=y;const xs=W*(1-hs/h),v=[],cv=.35;
    for(const q of[-1,1]){const E=e=>ends[e>0?1:0]?L-(W-xs)*.72:L,a=E(-1),b=E(1);v.push(...quad([q*W,ends[0]?cv:0,-L],[q*W,ends[1]?cv:0,L],[q*xs,hs,b],[q*xs,hs,-a]),...quad([q*xs,hs,-a-(ends[0]?.0:0)],[q*xs,hs,b],[0,h,b+(ends[1]?.9:0)],[0,h,-a-(ends[0]?.9:0)]))}
    for(const e of[-1,1]){if(!ends[e>0?1:0])continue;const b=(L-(W-xs)*.72);v.push(...quad([-W,cv,e*L],[W,cv,e*L],[xs,hs,e*(b-.5)],[-xs,hs,e*(b-.5)]));const Z=e*(b-.45);
      for(const q of[-1,1])v.push(...[[q*xs,hs,e*b],[0,h,e*b],[0,h,e*(b+.9)]].flat(),...[[q*xs,hs,e*b],[0,h,e*(b+.9)],[q*xs*1.02,hs,e*(b+.5)]].flat());
      tri(o,[[-xs+.3,hs-.1,Z],[0,h-.25,Z],[xs-.3,hs-.1,Z]].flat(),facade('blank',{...ws,ds:1}),0,0,0);const f=face(o,0,Z,e>0?0:Math.PI),ww=Math.min(5,xs*.95),wh=Math.min(1.5,(h-hs)*.4);pane(f,0,hs+.35,ww,wh,gs,'glass',.1);cube(f,0,hs+.2,.12,xs*1.8,.3,.25,tb);cube(f,0,hs+.5+wh,.12,ww+.8,.28,.25,tb);
      const l=Math.hypot(xs,h-hs)+.3,an=Math.atan2(h-hs,xs);for(const q of[-1,1]){const c=cube(f,q*xs/2,(h+hs)/2-.05,1.15,l,.5,.22,'#a7a49b');c.rotation.z=-q*an}}
    tri(o,v,R(),0,0,0,0,sl);cube(o,0,h+.12,0,.5,.4,(L-(W-xs)*.72)*2,'#4b5055');
    // Sous-face et abouts de chevrons clairs
    cube(o,0,-.12,0,W*2-.5,.2,L*2-.5,'#6a5f5c');const st=.85;for(let u=-W+.4;u<W;u+=st)for(const e of[-1,1])if(ends[e>0?1:0])cube(o,u,-.1,e*(L-.25),.16,.2,.6,'#e8e1cd');for(let u=-L+.4;u<L;u+=st)for(const q of[-1,1])cube(o,q*(W-.25),-.1,u,.6,.2,.16,'#e8e1cd');return o};
  // Corps principal, six niveaux
  body(-1,.1,15,21.6,21.4);iri(-1,.1,0,9,12.4,21.3,5.9,2.1,[1,1]);
  wall(-1,10.9,0,15,21.4,[[-3.4,4.6],[3.4,4.6]],3.57);wall(-1,-10.7,Math.PI,15,21.4,[[0,5.2]],3.57);wall(-8.5,.1,-N90,21.6,21.4,[[-7,4],[0,4],[7,4]],3.57);wall(6.5,.1,N90,21.6,21.4,[[7.2,3.6],[-1,3.6],[-7,3]],3.57);
  // Aile du jardin (nord-ouest)
  body(11.3,3.9,10,13.8,15.8);{iri(12,3.9,N90,8.2,7,15.5,4.6,1.7,[0,1])}
  wall(16.3,3.9,N90,13.8,15.8,[[0,5.6]],3.9);wall(11.3,10.8,0,10,15.8,[[0,5]],3.9);wall(11.3,-3,Math.PI,10,15.8,[[0,5]],3.9);
  // Aile de l'entrée, pignon au sud-ouest
  body(-1,-13.6,13.6,7,11.4);iri(-1.1,-12.6,0,8.6,5.9,11.3,5,1.9,[1,0]);
  wall(-1,-17.1,Math.PI,13.6,11.4,[[.4,4.8]],3.75);wall(5.8,-13.9,N90,6.4,11.4,[[0,3.2]],3.75);wall(-7.8,-13.9,-N90,6.4,11.4,[[0,3.2]],3.75);
  // Salon vitré du rez-de-chaussée sous un long auvent
  box(g,11,-9.9,7.6,13,1,gs,'glass',{h:4.6,np:1});for(let i=0;i<6;i++)cube(g,14.9,2.3,-16+i*2.5,.35,4.6,.35,tb);for(let i=0;i<4;i++)cube(g,7.4+i*2.4,2.3,-16.5,.35,4.6,.35,tb);cube(g,11,.35,-9.9,8.2,.7,13.4,'#aaa392');frus(g,11.2,-10.4,4.7,5.2,7.9,1.3,3.4,6.1,rf);cube(g,11.2,4.6,-10.4,10.1,.2,15.5,'#6a5f5c');for(let z=-17.9;z<-3;z+=.85)cube(g,16.2,4.62,z,.6,.2,.16,'#e8e1cd');for(let x=6.4;x<16.4;x+=.85)cube(g,x,4.62,-18.1,.16,.2,.6,'#e8e1cd');
  // Porche : deux colonnes, frise de bois sculpté, petit pignon
  {const f=face(g,4.4,-17.2,Math.PI);cube(f,0,.4,1.7,5.4,.8,3.8,'#b3ab98');for(const x of[-2,2])cyl(f,x,2.9,.26,3.5,'#a89d98',.8,.24,14);cube(f,0,4,2.9,4.4,.8,.25,'#4a3630');for(const x of[-2.1,2.1])cube(f,x,4,1.4,.25,.8,3,'#4a3630');pane(f,0,.8,2.6,2.8,gs,'glass',.2);
    const o=new T.Group();o.position.set(4.4,4.5,-19);g.add(o);const W=3.5,D=2.6,v=[];for(const q of[-1,1])v.push(...quad([q*W,.1,-D],[q*W,.1,D],[0,2.3,D],[0,2.3,-D+.4]));tri(o,v,R(),0,0,0,0,sl);cube(o,0,-.02,0,W*2-.4,.16,D*2-.3,'#6a5f5c');tri(o,[-2.3,.3,-1.5,0,1.9,-1.5,2.3,.3,-1.5],facade('blank',{...ws,ds:1}),0,0,0);const an=Math.atan2(2.2,W);for(const q of[-1,1]){const c=cube(o,q*W/2,1.15,-D+.1,4.2,.28,.2,'#a7a49b');c.rotation.z=-q*an}for(let u=-3.2;u<3.4;u+=.7)cube(o,u,0,-D+.1,.14,.18,.5,'#e8e1cd');
    for(let i=0;i<4;i++)cube(f,0,(4-i)*.2-.1,3.7+i*.4,3.6,.2,.45,'#b9b2a1')}
  chim(g,3.4,7.6,23,4.4,{c:'#b7a894'});cube(g,1.7,26.2,2.8,1.1,.1,1.4,'#8fb0c2');
};

DET['college-despagne']=p=>{
  const g=G2(p,-318,-72,-.3404),c='#e2d09f',lt='#ecdfb9',s={c,m:'stone',t:lt,f:'#efeade'},rf=['slate','#565f69'];
  // Rez-de-chaussée à arcs, cordons, quatre étages, attique
  const vol=(x,z,w,d,h,tw)=>{const h1=5.2,ha=3.4;box(g,x,z,w,d,1,s,'arch',{h:h1,np:1,bay:tw?w/2.01:3.6});box(g,x,z,w,d,tw?4:3,s,'win',{y:h1,h:h-h1-ha,np:1,bay:tw?w/2.01:3.6});box(g,x,z,w,d,1,s,tw?'arch':'win',{y:h-ha,h:ha,np:1,bay:tw?w/3.01:3.6});cube(g,x,.45,z,w+.35,.9,d+.35,'#c9b88c');for(const[y,o,k]of[[h1,.45,.35],[h-ha,.4,.3],[h,1.3,.45],[h-.4,.7,.4]])cube(g,x,y,z,w+o,k,d+o,lt)};
  for(const z of[13,-11.2]){vol(.6,z,21,z>0?8:7.6,21.6);gable(g,.6,z,21.4,z>0?8:7.6,21.8,3.4,rf,s,.2,0,{ax:'x'});for(const x of[-7,-1.5,4,8])for(const k of[-1,1]){const m=cube(g,x,23.6,z+k*2.1,1,.12,1.5,flat('#8fa9b8',{k:'sky',m:{roughness:.2}}));m.rotation.x=k*.72}}
  vol(-1,1,10,18,21.2);gable(g,-1,1,10,18,21.4,3.6,rf,s,.2,0,{ax:'z'});
  for(const[x,z,w,d,h]of[[-14.3,13.2,8.6,8.6,26.2],[-14.6,-10.8,8.6,8.6,25.8],[15.2,12.8,8.8,8.6,24.6],[15.4,-11,8.6,8.6,24.4]]){vol(x,z,w,d,h,1);
    // Balustrade ajourée et pinacles d'angle
    for(const k of[-1,1]){cube(g,x,h+1.35,z+k*(d/2+.1),w+.4,.22,.35,lt);cube(g,x+k*(w/2+.1),h+1.35,z,.35,.22,d+.4,lt);for(let i=0;i<9;i++){const t=(i-4)*(w-1.4)/8;cube(g,x+t,h+.75,z+k*(d/2+.1),.24,1.1,.24,c);cube(g,x+k*(w/2+.1),h+.75,z+t,.24,1.1,.24,c)}
      for(const j of[-1,1]){const X=x+k*(w/2-.05),Z=z+j*(d/2-.05);cube(g,X,h+1,Z,1,1.9,1,lt);cube(g,X,h+2.05,Z,1.3,.25,1.3,lt);cyl(g,X,Z,.36,1.1,c,h+2.15,.3,8);const m=mesh(new T.ConeGeometry(.4,1.9,8),flat(c),g,X,h+4.2,Z);const b=mesh(new T.SphereGeometry(.2,8,6),flat(lt),g,X,h+5.25,Z)}
      // Cartouche sculpté sous l'attique
      for(const f of[face(g,x,z+k*d/2,k>0?0:Math.PI),face(g,x+k*w/2,z,k*N90)]){cube(f,0,h-4.1,.1,1.5,1.1,.16,lt)}}
    cube(g,x,h+.3,z,w-.8,.5,d-.8,'#8e9294')}
  // Entrée au fond de la cour, côté allée
  {const f=face(g,4.02,1,N90),st=flat(lt);sign(f,'COLEGIO  DE  ESPAÑA',0,5.95,.2,8.4,{c:'#8a7a58'});for(const x of[-5.4,-2.7,0,2.7,5.4]){const S=new T.Shape();S.moveTo(-.95,0);S.lineTo(-.95,2.7);S.absarc(0,2.7,.95,Math.PI,0,true);S.lineTo(.95,0);S.closePath();mesh(new T.ExtrudeGeometry(S,{depth:.12,bevelEnabled:false}),flat(x?'#3b464c':'#2d2723'),f,x,.7,.06);const a=mesh(new T.TorusGeometry(1.08,.14,6,18,Math.PI),st,f,x,3.4,.15);for(const k of[-1,1])cube(f,x+k*1.08,2,.15,.28,2.8,.26,lt)}
    steps(f,0,.4,16,4,'#cfc6b0');cube(f,0,7.2,.7,3.4,.2,1.3,lt);for(const[x,q]of[[-.6,'#c60b1e'],[.6,'#2a4b9b']]){const m=cyl(f,x,1.6,.05,3,'#ddd',7.4,.04,6);m.rotation.x=.5;const d=cube(f,x,9.1,1.9,.9,1.5,.05,q);if(x<0)cube(f,x,9.1,1.93,.92,.7,.05,'#ffc400')}
    cube(f,0,.12,8.6,3.4,.12,14,'#c9bda4');for(const k of[-1,1])cube(f,k*4.3,.45,9,4,.8,11,'#b8ac92'),cube(f,k*4.3,1.2,9,3.2,1,10.2,'#4c6a3a')}
};
