/* Sixième lot : corrections d'après les plans et élévations d'architectes (consultés, non reproduits) */
/* Égypte : alvéoles de béton sur toutes les faces extérieures, panneaux gravés aux deux pignons */
{const o=DET['maison-degypte'],s={c:'#d9bd90',m:'panel'};ST['maison-degypte'].s=s;
DET['maison-degypte']=(p,L)=>{o(p,L);const P=L[0].o,C=[-358,-246],sd=flat('#d9bd90'),sh=flat('#c2a477'),bl=facade('blank',{...s,ds:1}),gl=facade('glass',{c:'#777',f:'#6f7678',g:'#47606c'});
  const cell=(f,W,y0,H,k0)=>{const nx=Math.round(W/3.3),ny=7,a=W/nx,b=H/ny,l=Math.hypot(a,b),t=Math.atan2(b,a);
    if(k0){cube(f,0,y0/2,.1,W-1,y0-.2,.3,facade('glass',{c:'#777',f:'#5a5f60',g:'#3f5058'}));for(let i=0;i<=nx;i++)cube(f,-W/2+i*a,y0/2,.5,.5,y0,.9,sd)}
    cube(f,0,y0+H/2,.6,W,H,1.2,gl);
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=-W/2+(i+.5)*a,y=y0+(j+.5)*b,k=(i+j)%2?1:-1,m=cube(f,x,y,1.9,l,.3,1.5,sd);m.rotation.z=k*t;tri(f,k>0?[-a/2,-b/2,1.3,a/2,-b/2,1.3,a/2,b/2,2.5]:[-a/2,-b/2,1.3,a/2,-b/2,1.3,-a/2,b/2,2.5],bl,x,y,0)}
    for(let j=0;j<=ny;j++)cube(f,0,y0+j*b,1.9,W+.3,.34,1.5,j?sd:sh);for(let i=0;i<=nx;i++)cube(f,-W/2+i*a,y0+H/2,1.9,.3,H,1.5,sd);cube(f,0,y0-.2,1.3,W+.3,.4,2.7,sh)};
  P.forEach((A,i)=>{const B=P[(i+1)%P.length],l=Math.hypot(B[0]-A[0],B[1]-A[1]);if(l<11)return;const mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2;let nx=(B[1]-A[1])/l,nz=-(B[0]-A[0])/l;if(nx*(mx-C[0])+nz*(mz-C[1])<0){nx=-nx;nz=-nz}
    const st=nz>.9,f=face(p,mx,mz,Math.atan2(nx,nz));if(!st)f.scale.z=.45;cell(f,l+(st?.4:-.3),st?5.6:3.4,st?20.2:22.4,1);if(st)for(const k of[-1,1])cube(f,k*(l/2+.3),15.7,1.2,.3,20.6,2.9,facade('glyph',s))})}}

/* Norvège : balcons filants sur toute la largeur du pignon sud */
{const o=DET['maison-de-norvege'];DET['maison-de-norvege']=(p,L)=>{o(p,L);const f=face(G2(p,-456,-111,-.0349),.2,-20.6,Math.PI),w=flat('#e4e6e3');for(let i=1;i<=5;i++){const y=i*3.5;cube(f,0,y+1.45,.1,12.4,2.5,.25,facade('glass',{c:'#80382d',f:'#ece8dc',g:'#475861'}));cube(f,0,y,.85,13.1,.28,1.7,w);cube(f,0,y+.62,1.65,13.1,.75,.08,flat('#cfe0dc',{k:'bv',m:{roughness:.15,transparent:true,opacity:.55}}));cube(f,0,y+1.08,1.65,13.1,.07,.1,w);for(const k of[-1,1])cube(f,k*6.55,y+.62,.85,.08,.9,1.6,w)}}}

/* Île-de-France : volume à pans coupés en haut et en bas, façade sud entièrement solaire */
{const nm='maison-de-lile-de-france';DET[nm]=(p,L)=>{const q=L[0],h=q.h,s={c:'#dcdfdd',m:'panel',f:'#59626a',t:0,sill:0},wall=facade('scat',s),bl=facade('blank',s),sol=facade('fen',{c:'#2f4d80',f:'#a9bbd0',g:'#35588f'}),pv=flat('#1b2338',{k:'pv4',m:{roughness:.22,metalness:.4}}),strip=facade('duo',{c:'#c9ccca',f:'#59626a',g:'#4f6d82',t:0,sill:0});
  const Y=[0,4.6,7.2,17.6,h],S=[5.6,5.2,0,0,5.2],N=[3.6,3.4,0,0,2.8],ring=k=>q.o.map(([x,z])=>z<-324?[x+(-107-x)*.1*(S[k]/5),z+S[k]]:z>-287?[x+(-106.5-x)*.12*(N[k]/3),z-N[k]]:[x,z]);
  const R=Y.map((_,k)=>ring(k)),n=q.o.length;let A=0;q.o.forEach((a,i)=>{const b=q.o[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]});
  for(let k=0;k<4;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[k][i],b=R[k][j],c=R[k+1][j],d=R[k+1][i],mz=(q.o[i][1]+q.o[j][1])/2,l=Math.hypot(q.o[i][0]-q.o[j][0],q.o[i][1]-q.o[j][1]),so=q.o[i][1]<-324&&q.o[j][1]<-324,no=q.o[i][1]>-287&&q.o[j][1]>-287;
    const V=[[a[0],Y[k],a[1]],[b[0],Y[k],b[1]],[c[0],Y[k+1],c[1]],[d[0],Y[k+1],d[1]]],T4=A<0?[V[0],V[1],V[2],V[0],V[2],V[3]]:[V[1],V[0],V[3],V[1],V[3],V[2]],m=so?(k===2?sol:k===3?pv:bl):no?(l>7&&k>0&&k<3?strip:bl):k===0?bl:wall;
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(T4.flat(),3));const e=mesh(skin(g,BAY*2,FL*2),m,p);if(m!==pv){e.material=m}}
  const top=R[4],sh=new T.Shape(top.map(([x,z])=>new T.Vector2(x,-z))),t=new T.ShapeGeometry(sh);t.rotateX(-N90);mesh(t,roofM('flat','#7d8487'),p,0,h,0).castShadow=false;
  const P2=flat('#232d4a',{k:'pv3',m:{roughness:.2,metalness:.4}});for(let z=-324;z<-290;z+=2.1)for(let x=-126;x<-98;x+=3.3)if([[-1.5,-1],[1.5,-1],[1.5,1],[-1.5,1]].every(([a,b])=>inP({k:'p',o:top},x+a*1.3,z+b*1.3))){const m=cube(p,x,h+.4,z,3.1,.1,1.75,P2);m.rotation.x=.16}}}
