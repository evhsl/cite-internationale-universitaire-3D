/* Quatrième lot : treize maisons reprises d'après le dossier de photographies (référence visuelle seulement) */
const WIN=(f,x,y,w,h,s,z=.06)=>{cube(f,x,y+h/2,z-.02,w+.32,h+.32,.12,s.t||s.c);cube(f,x,y-.1,z+.1,w+.42,.12,.3,s.t||s.c);pane(f,x,y,w,h,s,w>1.7?'glass':'fen',z+.02)};
const RAIL=(f,x,y,w,d=.9,z=.45,c='#565a58')=>{cube(f,x,y-.08,z,w,.16,d,'#d9d0bd');cube(f,x,y+.95,z+d/2-.05,w,.07,.07,c);for(let i=0;i<=w/.42;i++)cube(f,x-w/2+i*.42,y+.47,z+d/2-.05,.05,.95,.05,c);for(const k of[-1,1])cube(f,x+k*(w/2-.03),y+.5,z,.05,1,d,c)};
const ARCH=(f,x,y,w,h,s,z=.05)=>{const S=new T.Shape(),r=w/2;S.moveTo(-r,0);S.lineTo(-r,h-r);S.absarc(0,h-r,r,Math.PI,0,true);S.lineTo(r,0);S.closePath();const m=mesh(new T.ExtrudeGeometry(S,{depth:.08,bevelEnabled:false}),flat(s.g||'#3d4b55',{k:'ag',m:{roughness:.15}}),f,x,y,z);mesh(new T.TorusGeometry(r+.12,.13,5,16,Math.PI),flat(s.t),f,x,y+h-r,z+.1);for(const k of[-1,1])cube(f,x+k*(r+.12),y+(h-r)/2,z+.1,.26,h-r,.2,s.t);const fr=s.f||'#efe8d6';cube(f,x,y+h/2,z+.12,.09,h-.1,.05,fr);for(let i=1;i<h-.4;i+=.95)cube(f,x,y+i,z+.12,w-.1,.06,.05,fr);return m};
const QUO=(g,x0,x1,z0,z1,y0,y1,c)=>{for(let y=y0,i=0;y<y1-.3;y+=.62,i++){const l=i%2?1.3:.8;for(const x of[x0,x1])for(const z of[z0,z1])cube(g,x-Math.sign(x-(x0+x1)/2)*(l/2-.1),y+.28,z-Math.sign(z-(z0+z1)/2)*(l/2-.1),l,.54,l,c)}};

/* Cuba : côtés à grandes baies, galerie sur consoles, rive de tuiles et pinacles */
{const old=DET['fondation-rosa-abreu-de-grancher'];
DET['fondation-rosa-abreu-de-grancher']=p=>{old(p);const g=G2(p,487.95,-39.97,-.0349),s={c:'#d6ccb4',m:'stone',t:'#c2b698',f:'#5c4a3a'},H=15.4,pc='#ddd5c4';
  for(const[x0,x1,z0,z1]of[[-9,9,12,24],[-7.7,7.7,-13.5,12],[-9,9,-22.7,-13.5]]){for(const k of[-1,1]){const x=k<0?x0:x1,L=z1-z0,f=face(g,x,(z0+z1)/2,k*N90),end=L<20;box(f,0,.02,L-.3,.5,1,s,'blank',{h:H-.6,np:1});
      if(end){for(const u of[-L*.24,L*.24]){ARCH(f,u,1.1,2.3,5.6,s,.28);const m=cyl(f,u+(u<0?1.9:-1.9),.3,.75,.16,'#c2b698',0,.75,18);m.position.y=7.2;m.rotation.x=N90}for(const u of[-L*.3,0,L*.3])for(const y of[8.2,11.8]){WIN(f,u,y,1.15,2.3,s,.3);RAIL(f,u,y,1.9,.9,.7)}}
      else{const n=8,b=(L-1.5)/n;for(let i=0;i<n;i++){const u=(i-(n-1)/2)*b;ARCH(f,u,1.2,1.25,2.7,s,.28);WIN(f,u,5.2,1.1,2.2,s,.3);WIN(f,u,8.5,1.1,2,s,.3);WIN(f,u,11.9,.95,1.7,s,.3);if(i%2)RAIL(f,u,8.5,1.8,.8,.65);cube(f,u,4.3,.55,.22,.5,.7,'#c2b698')}RAIL(f,0,4.75,L-1,1.1,.75)}}
    const w=x1-x0,d=z1-z0;frus(g,(x0+x1)/2,(z0+z1)/2,H-.35,w/2+1.35,d/2+1.35,.75,w/2+.1,d/2+.1,['tile','#8d6a50']);cube(g,(x0+x1)/2,H+.48,(z0+z1)/2,w+.1,.12,d+.1,'#b3a68f');
    for(let z=z0+.8;z<z1;z+=3.1)for(const x of[x0+.3,x1-.3]){cube(g,x,H+1,z,.5,1.1,.5,pc);cone(g,x,z,.42,1.1,H+1.5,['flat',pc],4);cube(g,x,H+1.15,z+1.5,.05,.06,2.8,'#444')}}}}

/* Monaco : soubassement à bossages, attique en retrait, pavillon à relief et terrasse sud */
Object.assign(ST['fondation-de-monaco'],{only:[]});
DET['fondation-de-monaco']=p=>{const g=G2(p,376.3,22,-.0349),s={c:'#dcc69c',m:'stone',t:'#ecdcb8',f:'#f1ece0'},cc='#e6d5ae',rf=['tile','#a8593a'];
  const V=(z0,z1,h,at,top)=>{BLK(g,-7,8,z0,z1,[[1.3,1,s,'blank'],[3.8,1,s,'win'],[h-5.1,Math.round((h-5.1)/3.5),s,'win']],{bay:3,pl:'#c4ae84'});cube(g,.5,5.15,(z0+z1)/2,15.6,.35,z1-z0+.6,cc);QUO(g,-7,8,z0,z1,1.2,h-.5,cc);for(let y=1.5;y<5;y+=.62)cube(g,.5,y,(z0+z1)/2,15.14,.05,z1-z0+.14,'#a8946c');cube(g,.5,h,(z0+z1)/2,17,.4,z1-z0+2,cc);frus(g,.5,(z0+z1)/2,h+.2,8.7,(z1-z0)/2+1.2,.7,7,(z1-z0)/2-.5,rf);box(g,.5,(z0+z1)/2,13.4,z1-z0-1.4,1,s,'win',{y:h+.3,h:at,np:1,bay:3,co:cc});ROOF(g,-6.2,7.2,z0+.7,z1-.7,h+at+.4,top,rf,null,1.2)};
  V(-16,5.5,15.6,2.7,21);V(5.5,20.5,19,3,25);
  {const f=face(g,-7,13,-N90);cube(f,0,20.6,.75-1.4,5.4,2,.2,'#efe2c2');for(let i=0;i<14;i++){const m=mesh(new T.SphereGeometry(.3,8,6),flat('#d9c59b'),f,-2.3+i*.35,20.6+(i%3-1)*.5,-.5);m.scale.set(1.2,.8,.4)}cube(f,0,2.6,1,6.4,5.2,2,cc);cube(f,0,5.5,1.2,7.4,.5,2.9,'#efe2c2');door(f,0,2.05,2.8,4,'#2f2b27');for(const k of[-1,1]){cyl(f,k*2.3,2.2,.32,4.4,'#efe2c2',.4,.3);cube(f,k*2.6,6.3,2.2,.5,1,.5,cc);const a=cube(f,k*.9,8.4,2.4,1.1,.8,.05,k<0?'#ce1126':'#22408f');a.rotation.z=k*.1}steps(f,0,2.6,7.4,4)}
  box(g,.5,-18.6,13,5.2,1,s,'win',{h:6.4,np:1,bay:4.2,co:cc});for(let i=0;i<=20;i++)cyl(g,-5.8+i*.63,-21,.12,.75,cc,6.7,.08,6);for(const x of[-5.8,6.8])for(let i=0;i<7;i++)cyl(g,x,-20.6+i*.7,.12,.75,cc,6.7,.08,6);cube(g,.5,7.55,-21,13.2,.2,.4,cc);for(const x of[-5.8,6.8])cube(g,x,7.55,-18.6,.4,.2,5,cc)};

/* Arménie : grandes arcades sur trois niveaux, pignons sculptés */
Object.assign(ST['maison-des-etudiants-armeniens'],{only:[]});
DET['maison-des-etudiants-armeniens']=(p,L)=>{const g=G2(p,480.7,30,-.0349),s={c:'#cfae7c',m:'stone',t:'#dfc79b',f:'#4c3f33',g:'#37434a'},cc='#dcc294',rf=['tile','#6f4336'];
  const wall=(f,W,n,H,gab)=>{const b=W/n;for(let i=0;i<n;i++){const u=(i-(n-1)/2)*b;WIN(f,u,1.3,1.3,2,s,.05);ARCH(f,u,11.6,1.5,2.7,s,.06);for(const y of[5.2,8.4]){WIN(f,u,y,1.5,2.5,s,.06);cube(f,u,y-.05,.2,1.5,.12,.3,cc)}for(const k of[-1,1]){cyl(f,u+k*.98,.16,.14,9.2,'#e3cda2',4.7,.14,8);cube(f,u+k*.98,14,.16,.4,.25,.35,cc)}mesh(new T.TorusGeometry(1.05,.22,5,18,Math.PI),flat('#e3cda2'),f,u,13.55,.14);if(i<n-1){const m=cyl(f,u+b/2,.1,.32,.12,cc,0,.32,14);m.position.y=14.4;m.rotation.x=N90}for(const k of gab?[-.62,0,.62]:[-.5,.5])WIN(f,u+k,16,gab?.5:.85,1.35,s,.05)}
    cube(f,0,4.4,.12,W,.35,.4,cc);cube(f,0,15.25,.12,W,.35,.45,cc);cube(f,0,H-.1,.12,W,.35,.5,cc)};
  box(g,-.2,-3,12,31.6,1,s,'blank',{h:17.8,np:1});gable(g,-.2,-2.7,12,16,17.8,3.6,rf,s,.3,0,{ax:'z'});cube(g,-.2,.5,-3,12.4,1,32,'#a88a5f');
  for(const[z,w]of[[9.2,8.8],[-14.6,8.8]]){box(g,-.2,z,14,w,1,s,'blank',{h:18,np:1});gable(g,-.2,z,14,w,18,5.6,rf,s,.25,0,{ax:'x',cop:'#e3cda2'});for(const k of[-1,1]){const f=face(g,-.2+k*7,z,k*N90);wall(f,w,3,18,1);WIN(f,0,19.6,.8,1.9,s,.1);for(let i=0;i<5;i++)for(const q of[-1,1])cube(f,q*(3.3-i*.62),18.7+i*.78,.1,.62,.5,.25,'#e3cda2')}}
  for(const k of[-1,1]){const f=face(g,-.2+k*6,-2.6,k*N90);wall(f,15,5,17.8)}for(const k of[1,-1]){const f=face(g,-.2,k>0?13.6:-19,k>0?0:Math.PI);wall(f,12,4,18)}
  const q=L[1];if(q)prism(p,q.o,4.8,facade('duo',s),0,0,0,'#b9a27a',{fl:1,par:cc})};

/* Asie du Sud-Est : bandeaux blancs, auvents de tuiles vernissées, pignon au dragon */
Object.assign(ST['maison-des-etudiants-de-lasie-du-sud-est'],{only:[]});
DET['maison-des-etudiants-de-lasie-du-sud-est']=p=>{const g=G2(p,526,-34,.0524),o={c:'#e0a95f',t:'#f3ecdb',f:'#4e3326',g:'#3a4146'},w={c:'#efe8d8',t:'#efe8d8',f:'#4e3326',g:'#3a4146'},rf=['tile','#a45c3b'],ed='#8c7a45',wh='#f3ecdb';
  const skirt=(x,z,W,D,y,ov=1.2)=>{frus(g,x,z,y,W/2+ov,D/2+ov,.75,W/2-.1,D/2-.1,rf);cube(g,x,y-.02,z,W+2*ov+.1,.2,D+2*ov+.1,ed);cube(g,x,y-.2,z,W+2*ov-.5,.2,D+2*ov-.5,wh)};
  const V=(x0,x1,z0,z1,h,n,rise,sk=1,ped)=>{const x=(x0+x1)/2,z=(z0+z1)/2,W=x1-x0,D=z1-z0,h0=4,fh=(h-h0)/n;BLK(g,x0,x1,z0,z1,[[h0,1,w,'tall']],{bay:2.9,pl:'#d9c08a'});for(let i=0;i<n;i++){box(g,x,z,W,D,1,o,'cross',{y:h0+i*fh,h:fh,np:1,bay:3.1});cube(g,x,h0+i*fh+.42,z,W+.16,.84,D+.16,wh);for(let k=0;k<3;k++)cube(g,x,h0+i*fh+.2+k*.24,z,W+.24,.05,D+.24,'#cfc6b2')}if(sk)skirt(x,z,W,D,h0-.1);asia(g,x,z,W,D,h,rise,rf,1.3,0,.35);cube(g,x,h+.12,z,W+2.7,.16,D+2.7,ed)};
  V(-15,2,7,19,14.6,3,2.6);V(2,14.6,-28,18.6,14.9,3,2.3);V(1,16.6,-28,-17.5,17.6,4,1.6,0);V(-14.4,2,-28,-17,11,2,1.4);V(-15.6,-7,-1.6,5,7.4,1,1.2,0);
  // Tour et pignon au dragon, tourné vers le nord
  box(g,7,13,8,11.4,1,o,'cross',{y:15,h:5,np:1,bay:2.7});cube(g,7,15.6,13,8.2,1,11.6,wh);cube(g,7,19.9,13,8.3,.5,11.7,wh);hip(g,7,12.6,8,10.6,20,1.3,rf,.9);
  {const f=face(g,7,18.75,0),S=new T.Shape([[-3.6,0],[-3.6,1.7],[-2.4,2.2],[0,4.1],[2.4,2.2],[3.6,1.7],[3.6,0]].map(v=>new T.Vector2(...v)));mesh(new T.ExtrudeGeometry(S,{depth:.5,bevelEnabled:false}),flat(wh),f,0,19.4,-.3);cube(f,0,24,0,.9,1.2,.5,wh);for(const[x,y,r,c]of[[0,21.3,.75,'#b98a3e'],[-.8,21,.5,'#7f8fa0'],[.8,21,.5,'#7f8fa0'],[-1.5,20.6,.45,'#8797a5'],[1.5,20.6,.45,'#8797a5'],[0,20.6,.5,'#a8472f'],[-.55,22,.4,'#c49a4c'],[.55,22,.4,'#c49a4c']]){const m=mesh(new T.SphereGeometry(r,12,8),flat(c),f,x,y,.22);m.scale.set(1.1,.85,.35)}}
  // Fronton blanc du pignon est
  {const f=face(g,-15,13,-N90);tri(f,[-4.6,15.6,-.4,0,18.6,-.4,4.6,15.6,-.4],facade('blank',{c:wh,ds:1}),0,0,0);for(const k of[-1,1]){const c=cube(f,k*2.3,17.2,-.35,5.6,.3,.5,wh);c.rotation.z=-k*.578}const m=cyl(f,0,-.3,.35,.1,'#a8472f',0,.35,16);m.position.y=16.7;m.rotation.x=N90}
  // Porche d'entrée au creux des deux ailes
  {const f=face(g,2,3,-N90);cube(f,0,3.6,1.6,8,.3,3.6,wh);frus(f,0,1.6,3.8,4.6,2.4,1,3.4,.4,rf);for(const x of[-3.4,-1.2,1.2,3.4])cube(f,x,1.8,3,.5,3.6,.5,wh);steps(f,0,3.4,4,6)}};

/* Chine : brique grise, dalles claires à chaque étage, escaliers suspendus entre les deux corps */
Object.assign(ST['maison-des-etudiants-chinois'],{only:[]});
DET['maison-des-etudiants-chinois']=(p,L)=>{const P=L[0].o,H=24.4,s={c:'#7b767d',m:'brick',f:'#d5d9da',g:'#7d95a0'},wd={c:'#9a6b45',f:'#c9a06c',g:'#39434a',t:'#7c5236'},out=facade('brise',s),ins=facade('win',wd),hull=[[399,-232],[400,-216],[405,-211],[436,-210],[468,-209],[476,-217],[474,-225],[458,-237],[453,-239],[405,-236]];
  const dl=(x,z)=>Math.min(...hull.map((a,i)=>{const b=hull[(i+1)%hull.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.hypot(a[0]+u*t-x,a[1]+v*t-z)}));
  prism(p,P,H,(x,z)=>dl(x,z)<2.6?out:ins,0,0,0,'#a9a7a2',{fl:8,par:'#dcd9d6'});
  P.forEach((a,k)=>{const b=P[(k+1)%P.length],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l<.4||dl(mx,mz)>2.6)return;for(let i=1;i<=8;i++){const m=cube(p,mx,i*H/8-.05,mz,l+.5,.2,.9,'#e3e0dc');m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}});
  L.slice(1).forEach(q=>prism(p,q.o,Math.min(q.h,7.4),facade('glass',wd),0,0,0,'#6f8a4c',{fl:2,par:'#dcd9d6'}));
  const st=flat('#e9e9e8',{k:'dss',m:{side:2}});for(let i=0;i<6;i++){const y=5.5+i*3.1,z=-213.2-(i%2)*3.2,k=i%2?1:-1,m=cube(p,436.3,y+1.4,z,7.6,.35,1.7,st);m.rotation.z=k*.4;const r=cube(p,436.3,y+2.1,z+.85,7.6,1,.1,st);r.rotation.z=k*.4;cube(p,436.3-k*3.2,y+(k>0?-.1:-.1),-214.8,1.8,.3,5,st)}
  cube(p,436.3,2,-216,6.6,4,.3,facade('glass',{c:'#777',f:'#c7cdd0',g:'#53686f'}));for(let i=0;i<14;i++){const x=405+i*5,z=i>6?-212.5:-213.5;if(Math.abs(x-436)<5)continue;const m=mesh(new T.IcosahedronGeometry(.9+rnd()*.7,1),flat(i%4?'#5f7d3c':'#9aa53d'),p,x,H+.9,z);m.scale.y=.8}};

/* Francophonie : bandeaux de béton clair, volets de bois, claire-voie à l'entrée */
Object.assign(ST['maison-des-etudiants-de-la-francophonie'],{only:[]});
DET['maison-des-etudiants-de-la-francophonie']=(p,L)=>{const q=L[0],s={c:'#a3a8aa',m:'panel',f:'#5a4a38'},wf=facade('franco',s),bl=facade('blank',s);prism(p,q.o,q.h,(x,z,l)=>l>30?wf:bl,0,0,0,'#a9abab',{fl:8,par:'#cfd4d7'});
  const A=[498,-219],B=[513,-170],l=Math.hypot(15,49),r=Math.atan2(-49/l,15/l)-0,f=face(p,(A[0]+B[0])/2,(A[1]+B[1])/2,Math.atan2(-49/l,15/l));
  for(let i=1;i<8;i++)cube(f,0,i*q.h/8,.06,l,.09,.16,'#8f979c');cube(f,-22,10,.45,5.4,15.6,.3,'#6b4a2c');for(let i=0;i<17;i++)cube(f,-24.6+i*.32,10,.75,.13,15.8,.5,'#c07d3d');pane(f,-22,.2,5,2.1,{c:'#777',f:'#b97a40',g:'#4b5a60'},'glass',.6);
  // Annexe basse au sud, d'après le plan masse des architectes
  const an=[[498,-219],[480.5,-217.6],[478.6,-231.5],[497.4,-232.4]];prism(p,an,4,facade('blank',{c:'#9da2a4',m:'panel'}),0,0,0,'#7d8f5e',{fl:1,par:'#b6babb'});{const g=face(p,489.2,-218.3,Math.atan2(-1.4/17.5,1));for(let i=0;i<14;i++)cube(g,2+i*.36,1.45,.12,.3,2.7,.12,'#b97a40');pane(g,-4,.4,5,2.4,{c:'#777',f:'#b97a40',g:'#4b5a60'},'glass',.1)}for(let i=0;i<8;i++){const m=mesh(new T.IcosahedronGeometry(.8,1),flat('#6f8a4c'),p,482+i*1.9,4.4,-222-(i%3)*3);m.scale.y=.6}};

/* Victor Lyon : brique, rez-de-chaussée et tour d'escalier en pierre blanche */
Object.assign(ST['fondation-victor-lyon'],{only:['49']});
DET['fondation-victor-lyon']=(p,L)=>{const b={c:'#99493a',m:'brick',t:'#f0ece2',f:'#eef0ee'},w={c:'#ece8dd',m:'stone',t:'#ece8dd',f:'#2f3638',g:'#31424b'},B=facade('blank',b),D=facade('duo',b);prism(p,L[0].o,14.3,(x,z,l)=>z>-46||l<6?B:D,0,0,0,'#a9a498',{fl:4,par:'#efeae0'});prism(p,L[1].o,17.8,D,0,0,0,'#a9a498',{fl:5,par:'#efeae0'});
  const f=face(p,57,-41.3,.02);for(const x of[-10,-3.3,3.4,10.6])for(const y of[5.7,8.6,11.5]){cube(f,x,y+.85,.14,5.1,2.1,.24,'#f3f0e7');for(const k of[-1,1])WIN(f,x+k*1.22,y+.1,2.25,1.5,b,.22)}for(const y of[6,9,12])WIN(f,-14.6,y,.9,1.2,{...b,f:'#2f3638'},.1);
  cube(f,-1.2,2.5,1.4,28.4,5,2.8,facade('blank',w));cube(f,-1.2,5.05,1.4,28.8,.25,3.2,'#f6f3ea');for(const x of[-12.4,-9.4,-6.6,1.6,4.4,7.2])pane(f,x,1.6,2.1,2.7,w,'glass',2.84);for(const x of[10.2,12])WIN(f,x,2.2,.9,1.5,w,2.84);door(f,-2.6,2.95,2.4,3.6,'#23282a',1);cube(f,-2.6,4.95,4,5.4,.25,2.6,'#f6f3ea');steps(f,-2.6,3.3,5.6,6);
  const tw=new T.CylinderGeometry(2.7,2.7,16.4,8);mesh(tw,facade('blank',w),p,39.4,8.2,-42.6,Math.PI/8);cyl(p,39.4,-42.6,2.95,.35,'#f6f3ea',16.4,2.95,8);for(const a of[-.79,0,.79]){const h=face(p,39.4+Math.sin(a)*2.5,-42.6+Math.cos(a)*2.5,a);for(let i=0;i<4;i++){WIN(h,0,2.6+i*3.4,.95,2.3,w,.05)}}cyl(p,35.4,-46,.08,9,'#e8e8e4',17.5,.05,6)};

/* AgroParisTech : cour à balcons arrondis, attique de brique jaune, brisis à pignons */
Object.assign(ST['maison-internationale-agroparistech'],{only:[]});
DET['maison-internationale-agroparistech']=(p,L)=>{const g=G2(p,-337,-10,-.7679),g0=g,s={c:'#ebe7dc',t:'#f4f1e8',f:'#f7f5ef'},y={c:'#d1ab66',m:'brick',t:'#ebe7dc',f:'#f7f5ef'},gr={c:'#b7a88e',m:'brick',t:'#ebe7dc'},rf=['slate','#5a6674'],cc='#f1eee4',lay=[[2.6,1,gr,'win'],[11.6,4,s,'win'],[3,1,y,'win']];
  const g2=G2(g,2.6,-14.45,.283);for(const[g,a,b,c,d]of[[g0,-7,17.3,7.8,18.4],[g2,-11,11,-5.3,5.3],[g0,-9.2,-2,-11,9]]){BLK(g,a,b,c,d,lay,{co:cc,bay:3.3,cw:1.4});ROOF(g,a,b,c,d,17.4,21.4,rf,1.8,.7);ROOF(g,a+1,b-1,c+1,d-1,21.4,23,rf,null,.2)}
  {const q=L.find(q=>q.low);if(q)prism(p,q.o,7.4,facade('win',s),0,0,0,'#a9aba6',{fl:2,co:cc})}
  for(const[g,z,x]of[[g0,13.1,17.3],[g2,0,11]]){GAB(g,x,z,N90,5,17.4,5.6,s,rf,cc,{b:1,y0:2.6,n:5,d:5});const f=face(g,x,z,N90);RAIL(f,0,5.6,2.6,.9,.9);for(const k of[-1,1])chim(g,x-3,z+k*3.4,20,5.4,{c:'#cbb48c',m:'brick'})}
  // Fond de cour
  {const f=face(g,-2,-.6,N90);for(const u of[-5.6,0,5.6]){for(let i=0;i<4;i++){const yy=3.6+i*2.95;pane(f,u,yy,u?3.4:1.9,2.1,s,'glass',.08);cube(f,u,yy+2.2,.16,u?4:2.5,.25,.35,cc);const r=cyl(f,u,.35,1.1,.16,cc,yy-.15,1.1,18);r.scale.z=.8;for(let k=0;k<11;k++){const a=-1.45+k*.29;cube(f,u+Math.sin(a)*1.05,yy+.45,.35+Math.cos(a)*.84,.05,.9,.05,'#33383a')}const t=mesh(new T.TorusGeometry(1.05,.04,5,18,Math.PI),flat('#33383a'),f,u,yy+.92,.35);t.rotation.x=N90;t.scale.y=.8}ARCH(f,u,.3,2.2,2.5,s,.08)}GAB(f,0,0,0,4.4,17.2,4.6,s,rf,cc,{b:1,y0:14.3,n:1,d:4});const m=cube(f,0,19.4,.7,.7,1.1,.1,'#d1ab66')}
  cyl(g,8,-.6,1.3,.7,'#b5ad9c');const m=mesh(new T.IcosahedronGeometry(1.2,1),flat('#4d4944'),g,8,1.7,-.6);m.scale.set(.9,1.2,.9)};

/* Suède : enduit crème, volets bleus, deux œils-de-bœuf par versant */
DET['maison-des-etudiants-suedois']=p=>{const g=G2(p,-361.2,-85.6,-.1222),s={c:'#ecdcc0',t:'#f6efe0',f:'#8fb0bd'},e=13.2,rf=['tile','#6d4636'],W=14,D=16;BLK(g,-7,7,-8,8,[[4.4,1,s,'blank'],[8.8,3,s,'tall']],{co:'#f3e9d6',bay:2.8,pl:'#a9a498'});frus(g,0,0,e+.2,W/2+.7,D/2+.7,5.4,W/2-1.9,D/2-1.9,rf);cube(g,0,e+5.7,0,W-3.4,.3,D-3.4,'#5b3b2f');hip(g,0,0,W-3.8,D-3.8,e+5.8,1.4,['slate','#8c9296'],.1);
  for(const[x,z,r,L]of[[0,8,0,W],[0,-8,Math.PI,W],[7,0,N90,D],[-7,0,-N90,D]]){const f=face(g,x,z,r);for(let i=0;i<5;i++){const u=(i-2)*2.8*(L/14*.97);WIN(f,u,.9,1.35,2.9,{...s,f:'#eef3f3'},.05);if(i%2===0||L>15)for(const k of[-1,1]){cube(f,u+k*1.02,2.35,.1,.6,2.9,.1,'#7f9db0');for(let j=0;j<5;j++)cube(f,u+k*1.02,1.2+j*.56,.16,.5,.08,.04,'#dfe9ec')}}RAIL(f,0,4.75,1.9,.7,.4);cube(f,0,4.4,.1,L,.2,.3,'#f3e9d6');
    for(const u of[-2.7,2.7]){const zz=-1.05;for(const[R,l,c]of[[.95,1.7,'#f1ece0'],[.72,1.8,'#a9cbd6']]){const m=cyl(f,u,zz,R,l,flat(c),0,R,22);m.position.y=e+2.5;m.rotation.x=N90}for(const[a,b]of[[.09,1.4],[1.4,.09]])cube(f,u,e+2.5,zz+.95,a,b,.06,'#f1ece0');cube(f,u,e+1.45,zz+.7,2.1,.18,.6,'#d9d0bd')}}
  for(const x of[-4.4,4.4])chim(g,x,0,e+6,2.8,{c:'#ecdcc0'})};

/* Danemark : sept travées, avant-toit large, entrée côté rond-point */
Object.assign(ST['fondation-danoise'],{only:[]});
DET['fondation-danoise']=p=>{const g=G2(p,-411.6,-63.1,-.7679),s={c:'#7b5d58',m:'brick',t:'#f1eee7',f:'#f4f2ec'},rf=['tile','#a5583f'];BLK(g,-12,12,-7,7,[[1.5,1,s,'blank'],[16.6,5,s,'blank']],{pl:'#6a504c'});for(const k of[-1,1]){const f=face(g,0,k*7,k>0?0:Math.PI);for(let i=0;i<7;i++){const u=(i-3)*3.3;for(let j=0;j<5;j++){if(!j&&i===3&&k<0)continue;WIN(f,u,1.8+j*3.35,1.35,j?2:2.6,s,.05)}WIN(f,u,.25,1.2,.8,s,.05)}}for(const k of[-1,1]){const f=face(g,k*12,0,k*N90);for(const u of[-4,0,4])for(let j=0;j<5;j++)WIN(f,u,1.8+j*3.35,1.35,2,s,.05)}
  cube(g,0,18.1,0,26.6,.22,16.6,'#efeadd');for(let i=0;i<40;i++)for(const k of[-1,1])cube(g,-13+i*.667,17.95,k*8.1,.14,.2,.5,'#e3dccb');ROOF(g,-12,12,-7,7,18.2,22.6,rf,null,1.5);
  for(const k of[-1,1])for(const x of[-3.3,3.3]){const f=face(g,x,k*5.9,k>0?0:Math.PI);box(f,0,-.9,2,2.6,1,{c:'#e9e4d8'},'blank',{y:18.6,h:1.7,np:1});ARCH(f,0,18.9,1.1,1.5,{t:'#f1eee7'},.42);gable(f,0,-1,2.2,3,20.3,.9,rf,{c:'#e9e4d8'},.25,0,{ax:'z'})}
  {const f=face(g,0,-7,Math.PI);door(f,0,.1,1.7,3.8,'#4d5a60',.9);const m=cyl(f,0,.15,.55,.14,'#f4f2ec',0,.55,20);m.position.y=5.35;m.rotation.x=N90;cube(f,0,5.5,.25,.06,.4,.04,'#333');steps(f,0,.5,5.4,5)}
  cube(g,13.2,9,-1.5,2.4,18,6,facade('blank',{c:'#7c3a30'}));for(let i=0;i<14;i++){cube(g,14.5,9,-4.3+i*.43,.2,18,.2,'#93473a')}for(let i=0;i<5;i++)cube(g,12.3+i*.45,9,-4.6,.2,18,.2,'#93473a')};

/* Allemagne : pignon de grès aveugle fendu d'une bande vitrée, ailes de verre */
{const S=ST['maison-heinrich-heine-fondation-de-lallemagne'];S.only=['675','676'];S.b[675]={w:'glass',s:{c:'#cdb27c',f:'#4b5257'},par:'#eceae2'};S.b[676]=S.b[675];
DET['maison-heinrich-heine-fondation-de-lallemagne']=(p,L)=>{const s={c:'#d6b273',m:'panel',f:'#4b5257'},q=L[0],bd=facade('band',{c:'#cdb27c',m:'panel',f:'#4b5257'}),bl=facade('blank',s),P=q.o.filter(v=>v[1]<-272.5);prism(p,P,13.6,(x,z,l)=>z>-276||z<-334?bl:bd,3.8,0,0,'#a9a49a',{fl:4,par:'#dcd2b4'});prism(p,P.map(([x,z])=>[40+(x-40)*.8,-305+(z+305)*.94]),3.9,facade('glass',{c:'#888',f:'#565d61'}),0,0,0,'#999',{fl:1});
  const f=face(p,39,-273,0);for(let i=0;i<5;i++)pane(f,0,4.6+i*2.5,1.7,2.1,{c:'#8b8f90',f:'#9aa0a2',g:'#3f5058'},'glass',.08);cube(f,0,10.5,.03,1.9,13,.12,'#8b8f90');for(const x of[-4.7,4.7])cube(f,x,1.9,.6,.5,3.8,.8,'#c9c7be');cube(f,0,3.75,1.4,12.4,.5,3.6,'#e4e1d6');sign(f,'MAISON  HEINRICH  HEINE',0,3.75,3.26,7.4);pane(f,0,.1,3.6,2.8,{c:'#777',f:'#9aa0a2',g:'#3a4a50'},'glass',.2);
  for(const[x,w,z]of[[26,11.6,-264],[51.5,11.4,-263]]){cube(p,x,.6,z+.15,w,1.2,.6,facade('blank',{c:'#cdbb95',m:'rubble'}));cube(p,x,6.1,z-9.6,w+1.6,.3,21,'#e4e1d6')}for(const x of[29,34]){cyl(p,x,-256,.07,10,'#dfe3e4',0,.05,6)}cube(p,39,.12,-263,2.6,.2,18,'#cfc6b2')}}

/* Italie : fronton et loggia au centre, longue aile à arcades, façade côté Japon */
Object.assign(ST['maison-de-litalie'],{only:[]});
DET['maison-de-litalie']=p=>{const g=G2(p,-377,20,-.7679),s={c:'#e2c3b6',t:'#efe3d4',f:'#7e8a86',g:'#43565a'},cc='#eadfcf',rf=['tile','#a65b41'],pl='#c4b7a4',V=(a,b,c,d,h,n,t,ov=.8)=>{BLK(g,a,b,c,d,[[1.4,1,{c:pl,m:'stone'},'blank'],[h-1.4,n,s,'cross']],{co:cc,cw:1.5,bay:3.3});if(t)ROOF(g,a,b,c,d,h+.2,t,rf,null,ov)};
  V(-30,-5.6,-6.6,5,16.2,5,18.6);V(7.4,17,-3.4,7.7,15.8,5,0);V(-6.8,1.8,9,14.4,15,5,16.6);V(-6.6,7.4,-8,8.6,18.4,5,0);gable(g,.4,.3,14,16.6,18.6,4,rf,s,.9,0,{ax:'z',cop:cc});
  {const f=face(g,.4,-8,Math.PI);cube(f,0,18.5,.5,15.4,.5,1.6,cc);for(let i=0;i<21;i++)cube(f,-7.6+i*.76,18.1,.7,.3,.35,.6,'#f4ecdf');cube(f,0,16.8,.06,9.6,2,.14,'#5a4c44');for(let i=0;i<=6;i++)cube(f,-4.8+i*1.6,16.8,.25,.42,2.1,.4,cc);cube(f,0,15.7,.2,10.4,.25,.5,cc);
    ARCH(f,0,1.2,2.4,4.2,{t:cc,f:'#4a4038',g:'#3a3f3e'},.2);for(const k of[-1,1]){cyl(f,k*2,.7,.32,4.6,cc,1,.28);cyl(f,k*2.7,.5,.28,4.6,cc,1,.25)}cube(f,0,5.9,.7,6.6,.5,1.4,cc);tri(f,[-3.3,6.15,1.3,0,7.5,1.3,3.3,6.15,1.3],facade('blank',{c:cc,ds:1}),0,0,0);steps(f,0,1.3,6.4,6)}
  {const f=face(g,-17.6,-6.6,Math.PI);cube(f,0,2.9,1.5,22,5.8,3,facade('blank',{c:'#e8cbb8'}));cube(f,0,5.95,1.5,22.6,.3,3.5,cc);for(let i=0;i<7;i++)ARCH(f,(i-3)*3.1,.9,2.1,3.9,{t:cc,f:'#7a6a5c',g:'#4b5558'},2.98)}
  for(let i=0;i<9;i++)cube(g,12.4,18.3,-2.8+i*1.25,8.6,.14,.14,'#7b6a58');for(const x of[8.6,16.4])for(const z of[-2.8,2.2,7.2])cube(g,x,17.2,z,.2,2.2,.2,'#7b6a58')};
/* Mexique : enseigne et grande fresque gravée sur l'aile est */
{const o=DET['maison-du-mexique'];DET['maison-du-mexique']=(p,L)=>{o(p,L);sign(face(p,-175.6,-48,0),'MEXICO',.2,20.2,.12,3.6,{c:'#2c2f30',s:78});
  const[c,k]=cvs(1024,256),[c2,b]=cvs(1024,256);k.fillStyle='#e4dfd2';k.fillRect(0,0,1024,256);b.fillStyle='#999';b.fillRect(0,0,1024,256);const TR2=(f)=>{for(const[q,col]of[[k,'#8c5f4c'],[b,'#222']]){q.strokeStyle=col;q.lineWidth=3;q.lineCap='round';q.beginPath();f(q);q.stroke()}};
  for(let i=0;i<17;i++){const x=45+i*57,y=120+(i%3)*9,a=rnd()*.8;TR2(q=>{q.arc(x,y-28,10,0,7);q.moveTo(x-12,y-14);q.lineTo(x+12,y-14);q.lineTo(x+9,y+42);q.lineTo(x-9,y+42);q.closePath();q.moveTo(x-6,y+42);q.lineTo(x-8,y+86);q.moveTo(x+6,y+42);q.lineTo(x+9,y+86);q.moveTo(x+12,y-8);q.lineTo(x+30,y-8-30*a);q.moveTo(x-12,y-6);q.lineTo(x-24,y+16)});TR2(q=>{for(let j=0;j<5;j++){q.moveTo(x-4+j*2,y-40);q.quadraticCurveTo(x-20+j*10,y-62,x-26+j*13,y-58)}})}for(const x of[760,880])TR2(q=>{for(const r of[26,34,42]){q.moveTo(x+r,58);q.arc(x,58,r,0,5.4)}});
  const m=new T.MeshStandardMaterial({map:tex(c,1),bumpMap:tex(c2),bumpScale:.08,roughness:1}),f=face(p,-167.4,-92.5,Math.atan2(25.4,1.2)),q=new T.Mesh(new T.PlaneGeometry(24.6,3),m);
  cube(f,0,4.6,.5,25.2,3.9,1,facade('blank',{c:'#e4dfd2'}));q.position.set(0,4.6,1.03);f.add(q);cube(f,0,1.35,.1,25,2.7,.3,facade('blank',{c:'#a89474',m:'rubble'}));cube(f,-6,1.6,.2,10,2,.3,facade('glass',{c:'#777',f:'#33393b',g:'#3c4b52'}));cube(f,0,6.65,.4,25.6,.25,1.4,'#d2d1ca')}}
/* Inde : salon en saillie, cadre rose-gris et menuiseries de bois, sur pilotis */
{const S=ST['maison-inde'];S.b[700]={w:'blank',s:{c:'#8d7b78',m:'panel'},par:'#a3918d'};const o=DET['maison-inde'];DET['maison-inde']=(p,L)=>{o&&o(p,L);const A=[-454.1,-56.2],B=[-442.5,-38.4],l=Math.hypot(11.6,17.8),r=Math.atan2(11.6,-17.8)+Math.PI,mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2;
  const n=[Math.sin(0),0],yaw=Math.atan2(17.8,-11.6),f=face(p,mx,mz,yaw);cube(f,0,1.6,.5,l,3.2,.5,facade('glass',{c:'#777',f:'#8b8f90',g:'#39464a'}));for(let i=0;i<6;i++)cyl(f,-9+i*3.6,1.5,.25,3.3,'#c9c4ba');cube(f,0,5.7,1.1,l,4.2,.5,facade('glass',{c:'#777',f:'#efece4',g:'#4a5860'}));for(let i=0;i<8;i++)cube(f,-9.1+i*2.6,5.7,1.45,.95,4,.12,'#8a4f33');for(const y of[3.4,8.2])cube(f,0,y,1.4,l+1,.55,2.8,'#9c8a87');for(const k of[-1,1])cube(f,k*(l/2+.3),5.8,1.4,.45,5.2,2.8,'#9c8a87');cube(f,0,4.6,2.6,l,.06,.06,'#2f3030');for(let i=0;i<50;i++)cube(f,-l/2+i*l/50,4.1,2.6,.03,1,.03,'#2f3030')}}
