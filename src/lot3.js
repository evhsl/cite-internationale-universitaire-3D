/* Troisième lot : tour vitrée du Franco-britannique et maisons vérifiées ensuite */
function TOURFB(p,s,rf){const g=G2(p,-229.6,-47,-.0349),cp='#c4b79d',y=20.6,h=7.4;box(g,0,1.2,11.6,11.4,6,s,'cross',{h:y,np:1,bay:3.9});gable(g,0,1.2,11.6,11.6,y,h,rf,s,.1,0,{ax:'z',cop:cp});gable(g,0,1.2,11.6,11.4,y,h,rf,s,.1,0,{ax:'x',cop:cp});
  for(const[x,z,r]of[[0,7.05,0],[5.95,1.2,N90],[-5.95,1.2,-N90]]){const f=face(g,x,z,r);cube(f,0,y-1.2,.02,7.6,.3,.35,cp);for(const[u,H]of[[-2.6,3.4],[0,5.4],[2.6,3.4]]){pane(f,u,y-1,2.3,H,{c:cp,f:'#efe8d6',g:'#5f7684'},'glass',.1);cube(f,u,y-1+H+.1,.12,2.6,.22,.3,cp)}}
  cyl(g,0,1.2,1.5,2.6,'#4a3a33',y+h-.9,1.5,8);cyl(g,0,1.2,1.75,.3,cp,y+h+1.6,1.75,8);cone(g,0,1.2,2.1,2.5,y+h+1.8,['flat','#5a4a44'],8);cube(g,0,y+h+5,1.2,.1,1.8,.1,'#444')}

/* Île-de-France : fenêtres dispersées, pignon à baies, toit solaire */
{const o=ST['maison-de-lile-de-france'];Object.assign(o,{only:[]});
DET['maison-de-lile-de-france']=(p,L)=>{const q=L[0],s={c:'#d9dcda',m:'panel',f:'#59626a',t:0,sill:0},mS=facade('scat',s),mE=facade('blank',s);prism(p,q.o,q.h,(x,z,l)=>l<13&&z>-290?mE:mS,0,0,0,'#6f7678',{fl:8,par:'#e9ebe9'});
  const pv=flat('#232d4a',{k:'pv3',m:{roughness:.2,metalness:.4}});for(let z=-331;z<-284;z+=2.1)for(let x=-126;x<-98;x+=3.3)if([[-1.5,-1],[1.5,-1],[1.5,1],[-1.5,1]].every(([a,b])=>inP(q,x+a*1.3,z+b*1.3))){const m=cube(p,x,q.h+.45,z,3.1,.1,1.75,pv);m.rotation.x=.16}
  const a=q.o.filter(v=>v[1]>-287).sort((u,v)=>u[0]-v[0]),A=[-111,-282],B=[-102,-283],f=face(p,(A[0]+B[0])/2,(A[1]+B[1])/2,.11);for(let i=0;i<7;i++)pane(f,0,3+i*3.05,5.6,1.7,{c:'#777',f:'#cfd4d6',g:'#4f6d82'},'glass',.1)}}

/* Corée : équerre à angles ronds, lames blanches, toit planté */
Object.assign(ST['maison-de-la-coree'],{only:[]});
DET['maison-de-la-coree']=p=>{const arc=(a,b,c,n=7)=>{const r=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;r.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}return r};
  const P=[[-335,-258],[-332.4,-245.3],...arc([-321,-248],[-315.8,-250.2],[-312.4,-246.6],5),...arc([-305.6,-238.8],[-300.4,-232.6],[-292,-230.6]),[-279,-228],[-316,-274],[-321.5,-270]],C=[-309,-248],in1=P.map(([x,z])=>[x+(C[0]-x)*.07,z+(C[1]-z)*.07]);
  prism(p,in1,4.6,facade('glass',{c:'#999',f:'#c9cdcc',g:'#40505a'}),0,0,0,'#999',{fl:1});const west=(x,z)=>Math.abs((x+279)*46-(z+228)*37)/59<1.2,lv=facade('louv',{c:'#e6e7e5'}),wm=facade('scat',{c:'#eceeed',m:'panel',f:'#4d5658',t:0,sill:0});prism(p,P,22,(x,z)=>west(x,z)?wm:lv,4.4,0,0,'#83705a',{fl:7,smooth:1,par:'#efefec'});
  for(let i=1;i<7;i++)P.forEach((a,k)=>{const b=P[(k+1)%P.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]),m=cube(p,(a[0]+b[0])/2,4.4+i*3.14,(a[1]+b[1])/2,l+.3,.28,west((a[0]+b[0])/2,(a[1]+b[1])/2)?.1:.9,'#f3f3f0');m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])});
  // Podium, murets et bande technique
  prism(p,[[-331.5,-240],[-329,-231],[-318,-235],[-320,-246]],6.6,facade('blank',{c:'#a9a79f',m:'concrete'}),0,0,0,'#8f7a5e',{fl:2,par:'#b9b7ae'});cyl(p,-325,-237.5,2.2,.3,'#c9c5b8',6.4);
  const a=Math.atan2(46,37);for(const[u,v,w,d,h]of[[2,3.4,46,.5,1],[-2,5.6,30,1.4,1.3],[-19,8,8,5,2.4]]){const m=cube(p,-298.5+Math.cos(a)*u-Math.sin(a)*v,26.2+h/2,-251+Math.sin(a)*u+Math.cos(a)*v,w,h,d,'#dfe1df');m.rotation.y=-a}};

/* Julie-Victoire Daubié : deux barres vitrées sur pilotis, vide central et passerelles */
Object.assign(ST['residence-julie-victoire-daubie'],{only:[]});
DET['residence-julie-victoire-daubie']=p=>{const g=G2(p,231.4,-235.5,-.0436),s={c:'#9fb4bf',f:'#ccd5d8'},m=facade('jvd',s),al=facade('louv',{c:'#b9c1c4'}),top=roofM('flat','#dfe2e1');
  for(const[a,b]of[[-11,-1.6],[7,17.4]]){const w=b-a,x=(a+b)/2,d=29,G=new T.BoxGeometry(w,24.6,d),u=G.attributes.uv;for(let i=0;i<24;i++)u.setXY(i,u.getX(i)*(i<8?4:i<16?1:1.3),u.getY(i)*4);mesh(G,[m,m,top,top,al,al],g,x,3.4+12.3,.8);cube(g,x,28.3,.8,w+.3,.5,d+.3,'#dfe2e1');for(const k of[-1,1])for(let i=0;i<9;i++)cube(g,x+k*(w/2+.35),15.7,-13.4+i*3.55,.14,25.6,.14,'#c4cbce');for(let i=0;i<8;i++)for(const k of[-1,1])cube(g,x+k*(w/2+.3),3.5+i*3.5,.8,.6,.16,d,'#d5dadb');for(let i=0;i<5;i++)for(const k of[-1,1])cube(g,x+k*(w/2-1),1.7,-12+i*6.4,.45,3.4,.45,'#8d9598');}
  for(const z of[-8,5])for(let i=0;i<7;i++)cube(g,2.7,4+i*3.5,z,9,.35,3.4,'#aeb5b7');cube(g,2.7,16,-1.5,3,25,3.2,'#4d565a');cyl(g,-1,3,1.9,2.6,'#c5cbcd',28.4);cyl(g,3,-5,1.8,2.4,'#c5cbcd',28);};

/* Argentine : corps central surélevé, avant-corps à ailes biaises, loggia côté parc */
Object.assign(ST['maison-argentine'],{only:[]});
DET['maison-argentine']=p=>{const g=G2(p,-24,13,-.0436),s={c:'#e8dcb8',t:'#d9cca4'},cc='#d9cca4',rf=['tile','#c05f38'],V=(a,b,c,d,h,t,n,y=0)=>{BLK(g,a,b,c,d,[[h,n,s,'win']],{co:cc,cw:.9});ROOF(g,a,b,c,d,h+.2,t,rf,null,1)};
  V(-14.4,21.4,-20.6,-5.6,15.4,19.2,5);BLK(g,-3,10.4,-20.9,-5.3,[[18.6,6,s,'win']],{co:cc,cw:.9});ROOF(g,-3,10.4,-20.9,-5.3,18.8,22.4,rf,null,1);for(const[x,z]of[[-2.2,-10],[9.8,-10],[2,-15]])chim(g,x,z,18.6,3.8,{c:'#d8cda9'});
  V(-5,12,4.5,18.4,11.3,14.9,3);for(const[x,z,r]of[[-7.6,8,.62],[14.4,7.6,-.62]]){const f=face(g,x,z,r);box(f,0,0,8.4,6,3,s,'win',{h:11,np:1,co:cc});hip(f,0,0,8.4,6,11.2,2.3,rf,.9)}
  {const f=face(g,3.6,18.5,0);for(const x of[-5.6,-1.9,1.9,5.6])pane(f,x,.8,2.4,3.1,s,'arch',.08)}
  {const f=face(g,3.6,-20.7,Math.PI);for(const[x,w]of[[-2,14],[13.6,6.4]].map(([x,w])=>[-x+4,w])){box(f,x,1.6,w,3,1,s,'arch',{h:3.9,np:1,bay:2.5});frus(f,x,1.7,3.9,w/2+.7,2.3,1.2,w/2-.6,.4,rf);for(let i=0;i<=w/2.5;i++)cyl(f,x-w/2+i*2.5+.2,3.4,.2,3.4,'#e6dcbc',.2,.17,10)}for(const y of[9,12.6]){const m=cyl(f,14.6,.05,.75,.12,'#4a4a42',0,.75,18);m.position.y=y;m.rotation.x=N90}steps(f,6,3.4,7,4)}
  box(g,22,14,5,6,1,s,'win',{h:3.4,np:1});hip(g,22,14,5,6,3.4,1.6,['tile','#7a6a5c'],.5)};

/* Canada : tuiles brun-gris */
ST['maison-des-etudiants-canadiens'].rf=['tile','#8b7667'];

/* Arts et Métiers : damier de pierre rosée, travée centrale en saillie, gymnase */
{const nm='maison-des-eleves-ingenieurs-des-arts-et-metiers',o=ST[nm],s={c:'#c9b7a3',m:'patch',t:'#e3d9c8'};o.s=s;o.top='#77797a';o.par='#d9cdb9';o.b[668].s=s;
DET[nm]=(p,L)=>{const f=face(p,169.2,-249.4,-.52);box(f,0,1.2,38,3,7,s,'win',{y:7,h:23,np:1,bay:3.17});for(let i=0;i<=12;i++)cube(f,-19+i*3.17,18.5,2.95,.42,23.4,.7,'#ded3bf');for(const y of[7,30])cube(f,0,y,2.6,38.8,.6,1.8,'#ded3bf');for(let i=0;i<12;i++)pane(f,-17.4+i*3.17,.6,2.7,4.8,{c:'#555',f:'#6d6f6d',g:'#2e3436'},'louv',.4);for(let i=0;i<=12;i++)cube(f,-19+i*3.17,3,.8,.5,6,.9,'#a9a59b');
  const w=flat('#e3e6e6');for(const[u,v,a,b]of[[0,-6,34,.7],[-10,-10,.7,9],[8,-11,.7,8],[14,-8,14,.7],[-14,-13,12,.7],[4,-14,18,.7]])cube(f,u,31,v,a,.7,b,w);for(const[u,v]of[[-6,-9],[12,-12],[-15,-7],[2,-10]])cube(f,u,31.2,v,3,1.8,2.2,'#b9bdbd')}}
