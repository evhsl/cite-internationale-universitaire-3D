/* Deuxième lot : volumes et toits recalés sur le laser IGN. Repère local : x ouest, z nord */
const ROOF=(g,x0,x1,z0,z1,y,top,rf,ins,ov=.6)=>{const w=(x1-x0)/2+ov,d=(z1-z0)/2+ov,m=ins==null?Math.min(w,d)-.05:ins;frus(g,(x0+x1)/2,(z0+z1)/2,y,w,d,top-y,Math.max(.05,w-m),Math.max(.05,d-m),rf);if(ins!=null&&w-m>.5)cube(g,(x0+x1)/2,top+.05,(z0+z1)/2,(w-m)*2,.15,(d-m)*2,'#8b9299')};
/* lay : [hauteur, étages, style, fenêtres] de bas en haut */
const BLK=(g,x0,x1,z0,z1,lay,o={})=>{let y=0;const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;for(const[h,n,s,win]of lay){box(g,x,z,w,d,n,s,win,{y,h,np:1,bay:o.bay});y+=h;if(o.band)cube(g,x,y,z,w+.4,.3,d+.4,o.band)}if(o.co)cube(g,x,y,z,w+(o.cw||1.1),.45,d+(o.cw||1.1),o.co);if(o.pl)cube(g,x,.5,z,w+.3,1,d+.3,o.pl);return y};
const GAB=(g,x,z,r,w,y,h,s,rf,cop,o={})=>{const f=face(g,x,z,r);if(o.b)box(f,0,-.3,w,1.6,o.n||4,s,o.win||'win',{y:o.y0||0,h:y-(o.y0||0),np:1,bay:w/(o.k||1)});gable(f,0,-1.6,w,o.d||4.4,y,h,rf,s,.12,0,{ax:'z',cop});pane(f,0,y+h*.12,Math.min(1.7,w*.32),Math.min(2,h*.45),{...s,f:'#efeade'},'win',.55);return f};

/* Maison internationale */
Object.assign(ST['maison-internationale'],{only:[]});
DET['maison-internationale']=p=>{
  const g=G2(p,-77,-86,-.0349),st=ST0,br={c:'#b5745c',m:'brick',t:'#ece1ca',q:1,tw:16},rf=SLB,cc='#e8dcc2',lay=[[4.7,1,st,'tall'],[8.8,2,br,'tall']],o={co:cc,band:cc,bay:3.6};
  const luc=(x,z,r,y,w=2.5,h=3)=>{const f=face(g,x,z,r);box(f,0,-.8,w,2.4,1,{c:'#e6dac0',m:'stone',t:'#f1e8d3'},'win',{y,h,bay:w,np:1});const m=mesh(new T.CylinderGeometry(w/2+.15,w/2+.15,2.7,14,1,false,-N90,Math.PI),flat('#6b7985'),f,0,y+h-.05,-.8);m.rotation.x=-N90;m.rotation.order='YXZ'};
  for(const q of[-1,1]){const X=(a,b)=>q<0?[-b,-a]:[a,b];
    // Pavillons côté boulevard, à comble aigu
    {const[a,b]=X(20,33);BLK(g,a,b,22,38,lay,o);ROOF(g,a,b,22,38,13.6,24,rf);luc((a+b)/2-2.9,38.2,0,13.7);luc((a+b)/2+2.9,38.2,0,13.7);for(const s of[-1,1])for(const z of[27,33])luc(s<0?a-.2:b+.2,z,s*N90,13.7);chim(g,(a+b)/2-q*3.4,24.6,15,11.5,{c:'#a4543c',m:'brick'});chim(g,(a+b)/2+q*3.2,35.4,15,8.5,{c:'#a4543c',m:'brick'})}
    {const[a,b]=X(20,33);BLK(g,a,b,4,22,lay,o);ROOF(g,a,b,4,22,13.6,19.3,rf,3);for(const z of[8,12.5,17])luc(q*19.8,z,-q*N90,13.7)}
    // Corps de liaison entre pavillons
    {const[a,b]=X(20.5,33);BLK(g,a,b,-7,4,lay,o);ROOF(g,a,b,-7,4,13.6,22.4,rf,3)}
    // Ailes à terrasse bordée d'un brisis d'ardoise
    {const[a,b]=q<0?[-59,-32]:[33,69];const z0=q<0?-11:-14.5,z1=q<0?10.5:13.5;BLK(g,a,b,z0,z1,lay,o);ROOF(g,a,b,z0,z1,13.6,22,rf,3.6);const n=q<0?3:5;for(let i=0;i<n;i++)for(const s of[-1,1])luc(a+(i+.7)*(b-a)/(n+.4),s>0?z1+.4:z0-.4,s>0?0:Math.PI,13.9,3.3,4.1);for(let i=0;i<4;i++)cube(g,a+(i+1)*(b-a)/5,22.6,(i%2-.5)*6,2.4,1,3.2,'#c9ccc8')}
    // Pavillons côté parc
    {const[a,b]=X(20.5,33);BLK(g,a,b,-28,-7,[[5,1,st,'arch'],[12,3,br,'tall']],o);ROOF(g,a,b,-28,-7,17.1,26.8,rf);for(const s of[-1,1])for(const z of[-23,-17,-12])luc(s<0?a-.2:b+.2,z,s*N90,17.1);for(const x of[-3,3])luc((a+b)/2+x,-28.2,Math.PI,17.1);for(const z of[-25,-10])chim(g,(a+b)/2+q*3.6,z,19,9.5,{c:'#a4543c',m:'brick'})}
    // Tours de pierre à flèche carrée
    {const x=q*17.2,z=5;box(g,x,z,7.4,7.4,5,st,'slot',{h:19,np:1,co:'#efe7d2'});frus(g,x,z,19.2,4.3,4.3,10,.06,.06,rf);for(const r of[0,-q*N90]){const f=face(g,x+(r?-q*3.75:0),z+(r?0:3.75),r),m=mesh(new T.TorusGeometry(.95,.24,8,22),flat('#efe7d2'),f,0,16.2,.1),k=cyl(f,0,.05,.8,.12,'#39464e',0,.8,20);k.position.y=16.2;k.rotation.x=N90}}}
  // Corps central
  BLK(g,-18.5,18.5,-15,6,[[4.8,1,st,'arch'],[4,1,st,'win'],[7.6,1,st,'arch']],{co:'#efe7d2',band:'#efe7d2',bay:3.7});ROOF(g,-18.5,18.5,-2,6,16.5,23,rf,3.7);box(g,0,-8.5,37,13,1,st,'duo',{y:14.4,h:6,np:1,bay:3.7});cube(g,0,20.4,-8.5,38,.4,14,'#efe7d2');cube(g,0,20.65,-8.5,37.4,.12,13.4,'#8b9299');
  BLK(g,-19.5,19.5,-21.5,-15,[[3.6,1,st,'tall'],[10.2,1,st,'blank']],{co:'#efe7d2',bay:3.9});{const f=face(g,0,-21.5,Math.PI);for(let i=0;i<10;i++){const u=(i-4.5)*3.75;ARCH(f,u,4.4,2.5,7.6,{t:'#efe7d2',f:'#e9e4d6',g:'#4a5a63'},.08);cube(f,u+1.88,8.6,.2,.5,9.6,.4,'#efe7d2')}for(let i=0;i<=40;i++)cyl(f,-19.4+i*.97,.1,.13,.9,'#efe7d2',13.9,.1,6);cube(f,0,14.9,.1,39.4,.2,.45,'#efe7d2')};cube(g,0,13.95,-18.2,38.4,.2,6,'#8b9299');
  BLK(g,-5.4,5.4,2,8.2,[[4.8,1,st,'blank'],[4,1,st,'win'],[7.2,1,st,'arch']],{co:'#efe7d2',band:'#efe7d2',bay:3.6});ROOF(g,-5.4,5.4,-3,8.2,16.2,26.6,rf,3.9,.5);
  for(const x of[-3,3])cube(g,x,27.6,2.6,.14,2,.14,'#6b7985');
  {const f=face(g,0,8.2,0);const S=new T.Shape();S.moveTo(-1.8,0);S.lineTo(-1.8,3);S.absarc(0,3,1.8,Math.PI,0,true);S.lineTo(1.8,0);S.closePath();mesh(new T.ExtrudeGeometry(S,{depth:.14,bevelEnabled:false}),flat('#33413f'),f,0,1.1,.05);mesh(new T.TorusGeometry(2,.24,6,20,Math.PI),flat('#efe7d2'),f,0,4.1,.16);for(const k of[-1,1])cube(f,k*2,2.6,.16,.5,3,.4,'#efe7d2');steps(f,0,.6,15,7)}
};

/* Fondation Deutsch de la Meurthe : ardoise et suite de pignons */
{const D=ST['fondation-emile-et-louise-deutsch-de-la-meurthe'],o=DET['fondation-emile-et-louise-deutsch-de-la-meurthe'],rf=['slate','#565c63'];D.rf=rf;D.b.main.rf=rf;D.s.c='#b39a70';
DET.deutsch0=o}

/* Fondation Rosa Abreu de Grancher (Cuba) : toit-terrasse et façade baroque au nord */
Object.assign(ST['fondation-rosa-abreu-de-grancher'],{only:[]});
DET['fondation-rosa-abreu-de-grancher']=p=>{
  const g=G2(p,487.95,-39.97,-.0349),s={c:'#dbd2be',m:'stone',t:'#cabfa9',f:'#5c4a3a'},H=15.4,cc='#c9bea6',top='#b3a68f';
  const B=(x0,x1,z0,z1,win)=>{box(g,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,4,s,win,{h:H,np:1,top,tm:roofM('flat',top)});cube(g,(x0+x1)/2,H-.5,(z0+z1)/2,x1-x0+1,.4,z1-z0+1,cc)};
  B(-9,9,12,24,'win');B(-7.7,7.7,-13.5,12,'win');B(-9,9,-22.7,-13.5,'win');for(const[x,z,w,d]of[[0,18,20,14],[0,-.75,17,27],[0,-18.1,20,11.2]]){cube(g,x,H,z,w,.4,d,cc);cube(g,x,H+.24,z,w-1,.14,d-1,top)}
  for(const z of[17,9,1,-7,-16]){cube(g,0,H+.8,z,3.6,.9,2.6,'#dfe5e6');cube(g,z%2?4.6:-4.6,H+.7,z-3,1.8,1.1,1.5,'#cfc7b6')}for(const x of[-8.6,8.6])for(let z=-12;z<10;z+=3)cube(g,x,H+.8,z,.3,.9,2,cc);
  for(const k of[1,-1]){const f=face(g,0,k>0?24:-22.7,k>0?0:Math.PI),c=[[-5.4,0]];box(f,0,.35,12.6,1.2,1,s,'blank',{h:H+.4,np:1});for(let i=0;i<=16;i++){const a=Math.PI-i/16*Math.PI;c.push([Math.cos(a)*(i>2&&i<14?4.2:5.4),1.2+(i>2&&i<14?1:0)+Math.sin(a)*2.9])}c.push([5.4,0]);mesh(skin(new T.ExtrudeGeometry(new T.Shape(c.map(v=>new T.Vector2(...v))),{depth:1.3,bevelEnabled:false}),BAY*2,FL*2),facade('blank',s),f,0,H,-.3);for(const r of[1.5]){const m=cyl(f,0,1.1,r,.3,cc,0,r,24);m.position.y=H+2;m.rotation.x=N90}cube(f,0,H+.2,.5,13.4,.4,1.6,cc);
    for(const x of[-7.9,7.9])for(const y of[4.6,8.4,12.2]){const m=cyl(f,x,.1,1.05,.28,'#c6b99f',0,1.05,20);m.position.y=y;m.rotation.x=N90;const t=mesh(new T.TorusGeometry(.95,.16,6,20),flat('#e6dcc6'),f,x,y,.26)}
    for(const x of[-5,5])for(const y of[6.2,9.4,12.4]){const m=cyl(f,x,1,.32,.1,'#3a3732',0,.32,12);m.position.y=y;m.rotation.x=N90}
    cube(f,0,3.9,1.2,6.4,7.8,.7,'#d2c7af');cube(f,0,3.3,1.5,2.6,6.2,.5,'#2f2d2a');for(const x of[-2.5,2.5]){cube(f,x,.6,2,1.1,1.2,1.1,cc);cyl(f,x,2,.4,5.6,'#ddd3bd',1.2,.35);cube(f,x,8.6,1.9,.6,1.2,.6,cc)}cube(f,0,7.3,1.9,6.6,.7,1.4,'#ddd3bd');for(const q of[-1,1]){const m=mesh(new T.TorusGeometry(.8,.2,6,14,Math.PI),flat('#ddd3bd'),f,q*1.1,7.8,1.7)}pane(f,0,9.3,1.7,2.7,{c:'#cabfa9',f:'#4a3d30'},'win',1.05);cube(f,0,9.6,1.6,2.5,.9,.9,'#3b3a37');steps(f,0,2.6,9,5)}
};

/* Fondation des États-Unis : corps bas-pente brun, blocs d'angle à terrasse */
Object.assign(ST['fondation-des-etats-unis'],{only:['698'],top:'#b9a27a'});
DET['fondation-des-etats-unis']=p=>{
  const g=G2(p,-172.3,8,-.0262),s={c:'#c4956a',m:'brick',t:'#eadfc6',q:1},st={c:'#e2d5b8',m:'stone',t:'#eadfc6'},w={c:'#e2d5b8',m:'stone',t:'#eadfc6',f:'#8d3230'},cc='#e6dac0',lay=[[3.6,1,st,'arch'],[13.4,4,s,'win'],[3.4,1,s,'arch']];
  BLK(g,-28.5,22,7.6,17,lay,{co:cc,band:cc,cw:1.6,pl:'#d9ceb6'});ROOF(g,-29,22.5,7.6,17,20.6,25.4,['tile','#70503f'],null,.9);
  for(let i=0;i<9;i++)for(const k of[-1,1]){const m=cube(g,-25+i*5.4,23.2,12.3+k*2.9,1.7,.14,2.2,flat('#a9bdc6',{k:'sky2',m:{roughness:.2}}));m.rotation.x=k*.75}
  for(const[a,b,z0,z1]of[[-39.5,-28,-19.5,17.4],[21.5,38.8,5.5,17.8],[20.8,31.8,-19,5.5]]){const lo=a===20.8,dy=lo?-2.7:0;BLK(g,a,b,z0,z1,lo?[[3.4,1,st,'arch'],[11.2,4,s,'win'],[3,1,s,'arch']]:lay,{co:cc,band:cc,cw:1.8,pl:'#d9ceb6'});cube(g,(a+b)/2,20.75+dy,(z0+z1)/2,b-a-.6,.12,z1-z0-.6,'#94605a');cube(g,(a+b)/2+1,21.7+dy,(z0+z1)/2,3,2,3.4,'#cdbf9f')}
  // Oriels octogonaux à menuiseries rouges
  for(const[x,z]of[[-33.7,17.6],[31,17.6],[-33.7,-19.7],[27,-19],[-18,17.2],[12,17.2]]){const h=x===27?17.6:Math.abs(x)>20?20.4:17;const m=new T.CylinderGeometry(2.7,2.7,h,8),u=m.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*4,u.getY(i)*3);mesh(m,facade('cross',w),g,x,h/2,z,Math.PI/8);cyl(g,x,z,3.4,.4,cc,h,3.4,8)}
  {const f=face(g,-3,17.1,0);box(f,0,.6,13,1.6,1,st,'arch',{h:4.4,np:1,bay:2.6});cube(f,0,4.6,.8,13.6,.5,2.2,cc);for(let i=0;i<6;i++)cube(f,-6.2+i*2.48,5.4,1.6,.2,1.1,.2,cc);cube(f,0,6,1.6,13,.2,.3,cc);const sh=new T.Shape();sh.moveTo(-5,0);sh.absarc(0,-1.2,5.1,Math.PI*.92,Math.PI*.08,true);sh.lineTo(5,0);mesh(skin(new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}),BAY*2,FL*2),facade('blank',st),f,0,20.6,-.4)}
  chim(g,2,10.4,22.5,5,{c:'#cdbf9d'});
};

/* Maison des Afriques Lucien Paye : trois volumes sous cuivre vert */
Object.assign(ST['maison-des-afriques-lucien-paye'],{only:[]});
DET['maison-des-afriques-lucien-paye']=p=>{
  const g=G2(p,311,-18,-.0262),s={c:'#d0b88a',m:'stone',t:'#e3d2ab'},cc='#dccb9f',cu=['slate','#7fb39a'],V=(x0,x1,z0,z1,h,top,ov)=>{BLK(g,x0,x1,z0,z1,[[h,Math.round(h/3.3),s,'duo']],{co:'#8f8c82',cw:ov*2,bay:3.3,pl:'#b39c70'});const x=(x0+x1)/2,z=(z0+z1)/2,W=x1-x0,D=z1-z0;ROOF(g,x0,x1,z0,z1,h+.2,top,cu,null,ov-.2);for(let i=1;i<Math.round(h/3.3);i++)cube(g,x,i*3.3+.05,z,W+.3,.22,D+.3,cc);for(let u=z0+1;u<z1;u+=1.4)for(const k of[-1,1]){const l=Math.hypot(W/2,top-h),a=Math.atan2(top-h,W/2+ov);if(u<z0+W/2||u>z1-W/2)continue;const m=cube(g,x+k*W/4,(h+.2+top)/2+.12,u,l,.1,.14,'#a4cfb8');m.rotation.z=-k*a}};
  V(-8.2,2,-50,-4.5,16,19.7,.7);V(-8.6,1,17,38,17.4,20.4,.7);
  BLK(g,-.6,12,-7.5,22.5,[[19.6,6,s,'duo']],{co:'#77756d',cw:2.6,bay:3.75,pl:'#b39c70'});for(let i=1;i<6;i++)cube(g,5.7,i*3.27+.05,7.5,12.9,.22,30.3,cc);cube(g,5.7,20.4,7.5,10,1.2,26,'#c9b487');ROOF(g,1.2,10.2,-5,20,21,23.9,cu,null,1);
  box(g,-5.6,6.2,9,20,2,s,'glass',{h:8.2,par:cc,nk:1});
  // Portique vitré et frise sculptée, à l'ouest
  {const f=face(g,12,7.5,N90);cube(f,0,3.9,1.2,10.6,7.8,2.4,'#e4d6b2');pane(f,0,1,9.6,6.4,{c:'#777',f:'#cdbd94',g:'#33423f'},'glass',2.42);for(const x of[-1.7,1.7])cube(f,x,4,2.6,.5,6.6,.4,'#e4d6b2');cube(f,0,7.9,1.6,12,.4,3.8,'#d9c99f');steps(f,0,2.9,11,8);for(const k of[-1,1]){cube(f,k*9.8,2.6,.12,8.4,2,.3,'#b9a273');for(let i=0;i<9;i++){const m=mesh(new T.SphereGeometry(.42,8,6),flat('#dcc99b'),f,k*(6.2+i*.9),2.4+(i%3)*.3,.3);m.scale.set(.8,1.3,.35)}}}
  {const f=face(g,3,22.5,0);for(let i=0;i<5;i++)for(let j=0;j<16;j++)cube(f,i*.8-4.4,2+j*1.05,.12,.5,.75,.2,'#3f4b4a');for(let j=0;j<5;j++)pane(f,4,3+j*3.3,1.3,1.4,s,'win',.05)}
};

/* Maison du Maroc : grand pavillon, longue barre, galerie et aile est sous tuiles vertes */
Object.assign(ST['maison-du-maroc'],{only:[]});
DET['maison-du-maroc']=p=>{
  const g=G2(p,-487,18,.1047),s={c:'#eee9dc',t:'#f7f4ea'},rf=['tile','#3b8570'],cc='#f3efe4',V=(a,b,c,d,h,t,ov,n)=>{BLK(g,a,b,c,d,[[h,n,s,'win']],{co:cc,cw:ov*2,pl:'#b9b09d'});ROOF(g,a,b,c,d,h+.2,t,rf,null,ov-.15)};
  V(-29.6,-12.5,-2.5,14,23.6,28.2,1.4,7);V(-28,-16,-52,-2.5,17,21.4,1,5);V(21.5,33,-19.5,20,13.2,16.4,.9,4);
  BLK(g,-12.5,10.5,-1.5,12.5,[[5.6,1,s,'duo']],{co:cc,cw:1.6});ROOF(g,-12.5,10.5,-1.5,12.5,5.8,9.4,rf,null,.6);for(let i=0;i<9;i++)cube(g,-11+i*2.6,2.9,12.8,.5,5.4,.5,cc);
  box(g,16,7,11,29,1,s,'glass',{h:3.8,par:cc,nk:1,top:'#93a37c'});for(let i=0;i<5;i++)cyl(g,11.5+i*2.2,21.6,.25,3.4,cc);
  {const f=face(g,-22,14.5,0);cube(f,0,4.2,1.8,7,.4,4,cc);for(const x of[-3,3])cube(f,x,2,3.3,.5,4,.5,cc);door(f,0,.1,3,3.4);steps(f,0,2.4,7,6)}
  for(let i=0;i<26;i++){const a=i*.5;cube(g,27+Math.cos(a)*.9,.6+i*.42,21.2+Math.sin(a)*.9,1.7,.14,.55,'#d9d6cc',-a)}cyl(g,27,21.2,.16,11.6,'#c9c6bb');
  {const x=-22,z=-20;cube(g,x+4,21.4,z,2.2,6,2.2,cc);cube(g,x+4,24.6,z,2.8,.4,2.8,cc);cube(g,x+4,25.6,z,1.5,1.7,1.5,cc);}
  {const f=face(g,-16,-26,N90);cube(f,0,9,.25,2.6,15,.5,'#b9c6cc');for(let i=0;i<5;i++)cube(f,0,2.4+i*3.4,.45,2.9,.3,.6,cc)}
};

/* Fondation Biermans-Lapôtre : combles à croupe, entrée à tourelles côté parc */
{const nm='fondation-biermans-lapotre',S=ST[nm];S.only=[];S.rt='hip';
DET[nm]=(p,L)=>{const b={c:'#a5533d',m:'brick',t:'#eadfc7',q:1},st={c:'#e6dac0',m:'stone',t:'#f1e8d3'},A=.0349,h=L[0].h,M=[{k:'r',c:[-259.19,4.74],w:52,d:11.4,a:A,h,t:28.6,b:'0'},{k:'r',c:[-284.6,4.3],w:13.4,d:33,a:A,h,t:29,b:'0'},{k:'r',c:[-233,5.9],w:13.4,d:33,a:A,h,t:29,b:'0'}];
  for(const q of M)rbox(p,q,S,M);const g=G2(p,-259.19,4.74,-A);
  // Côté parc : pignon à redents, horloge et tourelles
  {const f=face(g,0,-5.8,Math.PI);box(f,0,.6,12,2.4,6,b,'cross',{y:4,h:h-3.6,np:1,qo:'#e6dac0'});box(f,0,.6,12.4,2.8,1,st,'blank',{h:5.4,np:1});gable(f,0,.9,12,1.2,h+.2,7.4,SLT,b,0,0,{ax:'z',step:'#eadfc7'});for(const x of[-6.6,6.6]){turret(f,x,1.2,1.5,3,st,'slot',7,SLT,h-7.5);const m=cone(f,x,1.2,1.5,2.4,0,['flat','#e6dac0'],12);m.rotation.x=Math.PI;m.position.y=h-8.7}const k=cyl(f,0,1.65,1.4,.3,'#f5f2e8',0,1.4,24);k.position.y=h+2.6;k.rotation.x=N90;for(const[w,H,x,y]of[[.14,1,0,.4],[.7,.14,.3,0]])cube(f,x,h+2.6+y,1.86,w,H,.05,'#33302c');door(f,0,2.05,3.2,5);[['#fdda24',-1],['#c0272d',1]].forEach(([c,k])=>cube(f,k*3,9.4,3.4,1.1,1.7,.05,c));steps(f,0,2.4,8,5)}
  // Côté boulevard : trois lucarnes de pierre et oriels
  for(const[x,w,H]of[[0,8,6.6],[-11.5,5,4.6],[11.5,5,4.6]]){const f=GAB(g,x,5.9,0,w,h+.3,H,st,SLT,'#eadfc7',{d:7});box(f,0,.5,w*.55,1.6,4,st,'cross',{y:6.6,h:h-6.4,bay:w*.55,np:1})}
  // Bouts d'ailes
  for(const[x,z,r]of[[-25.4,16.2,0],[26.2,17.8,0],[-25.4,-17,Math.PI],[26.2,-15.4,Math.PI]])GAB(g,x,z,r,5,h+.3,4.6,st,SLT,'#eadfc7',{d:6});
  cone(g,0,0,2,6,27.6,SLT,8);
}}

/* Norvège : couverture de zinc et panneaux solaires */
{const o=ST['maison-de-norvege'];o.top='#a6abab';o.b={710:{w:'blank',s:{c:'#80382d',m:'brick'},par:0},709:{},708:{}};o.only=['709','708'];
DET['maison-de-norvege']=p=>{const g=G2(p,-456,-111,-.0349),s=ST['maison-de-norvege'].s;BLK(g,-6.4,6.8,-20.6,20.4,[[21,6,s,'sq']],{co:'#c9ccca',cw:1});ROOF(g,-6.4,6.8,-20.6,20.4,21.2,22.8,['flat','#aeb4b4'],null,.4);for(let i=0;i<4;i++)for(const k of[-1,1]){const m=cube(g,.2+k*2.9,22.35,-13+i*9,3.2,.14,6.4,flat('#26304f',{k:'pv2',m:{roughness:.2,metalness:.4}}));m.rotation.z=-k*.23}cyl(g,-9,-12,2.6,21.4,facade('small',s));cyl(g,-9,-12,2.8,.3,'#c9ccca',21.4);
  {const f=face(g,6.8,-12,N90);sign(f,'MAISON DE NORVÈGE',0,4.35,4.12,5.6,{c:'#f2efe6'})}}}

/* Inde : extension aubergine à puits de lumière */
{const b=ST['maison-inde'].b;b[3]={s:{c:'#4a2a3a',m:'panel',f:'#b9b2ae'},w:'slot',par:'#5a3546',top:'#5a3546'};}

ST['fondation-hellenique'].top='#8b6f5d';ST['maison-tunisie'].top='#93a592';ST['maison-du-liban'].top='#bfc3c1';
