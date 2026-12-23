/* Septième lot : revues d'architecture des années 1930-1940 et fiche Docomomo (consultées, non reproduites) */
/* Grèce : ordonnance de la façade latérale d'après l'élévation publiée en 1933 */
{const nm='fondation-hellenique',o=DET[nm];ST[nm].w='blank';DET[nm]=(p,L)=>{o(p,L);const q=L[0],g=G2(p,...q.c,-q.a),s={c:'#d9d0bb',m:'stone',t:'#ebe3cf',f:'#ece6d6',g:'#3b4852'},cc='#e9e1cd',bl=facade('blank',s),gk=(f,u,y,w)=>{for(let i=0;i<w/.28;i++)cube(f,u-w/2+.14+i*.28,y,.1,.16,.2,.06,i%2?'#c9a65a':'#6f86a6')};
  for(const k of[-1,1]){const f=face(g,k*q.w/2,0,k*N90),m=k>0?1:-1;
    for(let i=0;i<10;i++){const u=(i-4.5)*3.06;if(i!==0)WIN(f,u,.25,1.45,1.15,s,.05);WIN(f,u,3.05,1.8,3.05,s,.05);cube(f,u,2.5,.12,1.95,.55,.1,cc);WIN(f,u,7.8,1.1,1.65,s,.05);gk(f,u,7.35,1);WIN(f,u,10.9,1.1,1.65,s,.05);WIN(f,u,14,1.1,1.65,s,.05);if(i<9){cube(f,u+1.53,10,.12,.85,5.2,.2,cc);cube(f,u+1.53,7.3,.16,1.05,.3,.3,cc)}}
    for(const[y,h,d]of[[1.95,.22,.35],[6.75,.3,.4],[13.35,.32,.8],[16.35,.35,1.1]])cube(f,0,y,.1,q.d+.2,h,d,cc);
    for(let i=0;i<8;i++)cube(f,-21+i*6,17,.05,.8,.9,.7,cc);
    for(const e of[-1,1]){const u=e*18.35;box(f,u,.1,6.3,1.1,1,s,'blank',{h:16.3,np:1});for(const[y,h]of[[.4,1.5],[2.7,2.2],[5.7,2.3],[8.8,1.6],[11.2,1.7],[14.1,1.5]])for(const a of[-.75,.75]){WIN(f,u+a,y+(a>0?-.12:.12)*(y<8),.85,h,s,.68);if(y>2&&y<11)for(let i=0;i<3;i++)cube(f,u+a-.26+i*.26,y-.36,.75,.15,.18,.06,i%2?'#c9a65a':'#6f86a6')}cube(f,u,13.35,.75,6.7,.35,.7,cc);cube(f,u,13.75,.7,6.2,.6,.4,cc);cube(f,u,12.85,.67,6.3,.5,.06,'#5f7fa8');for(const a of[-2.2,2.2])for(let i=0;i<5;i++)cube(f,u+a-.6+i*.3,12.3,.7,.17,.22,.06,'#6f86a6')}}
  // Façade arrière : porte encadrée et deux niches
  {const f=face(g,0,-q.d/2,Math.PI);for(const y of[7.8,10.9,14])for(const u of[-3.4,0,3.4])WIN(f,u,y,1.5,1.7,s,.05);for(const u of[-3.9,3.9]){ARCH(f,u,3,1.3,2.8,{...s,g:'#8f8672'},.05);cyl(f,u,.35,.28,1.7,cc,3.1,.2,10);cube(f,u,2.8,.3,1.9,.3,.6,cc)}WIN(f,0,3,1.7,2.9,{...s,g:'#4a3a2c',f:'#6b5138'},.1);cube(f,0,6.2,.3,2.9,.35,.7,cc);for(const k of[-1,1])cube(f,k*1.25,4.4,.2,.4,3.2,.4,cc);steps(f,0,2.9,3.2,8,cc);for(const y of[6.85,13.35,16.35])cube(f,0,y,.1,q.w+.2,.3,.6,cc)}
  {const f=face(g,0,q.d/2,0);for(const y of[13.35,16.35])cube(f,0,y,.1,q.w+.2,.3,.6,cc)}}}

/* Arménie : porche à fronton sur l'allée, inscription, salle de réunion en rotonde au sud */
{const nm='maison-des-etudiants-armeniens',o=DET[nm];DET[nm]=(p,L)=>{o(p,L);const g=G2(p,480.7,30,-.0349),s={c:'#cfae7c',m:'stone',t:'#dfc79b',f:'#4c3f33',g:'#37434a'},cc='#dcc294',rf=['tile','#6f4336'];
  {const f=face(g,6.8,9.1,N90);box(f,0,.5,4.3,1.7,1,s,'blank',{h:4.6,np:1});gable(f,0,.5,4.3,1.7,4.6,1.5,rf,s,.25,0,{ax:'z',cop:'#e3cda2'});ARCH(f,0,1,2,3.3,{...s,g:'#2e2621'},1.36);for(const k of[-1,1])for(const r of[1.25,1.55])cyl(f,k*r,1.46,.12,2.1,'#e3cda2',1.05,.11,8);steps(f,0,1.4,3.6,6,'#cdb78f')}
  sign(face(g,6.8,9.2,N90),'VNIVERSITE DE PARIS',0,18.35,.3,6.4,{c:'#6b5232',s:84});
  {const r=[[-4,-18.9],[-4,-21],[-1.9,-23.2],[1.5,-23.2],[3.6,-21],[3.6,-18.9]];prism(g,r,4.6,facade('duo',s),0,0,0,'#b9a27a',{fl:1,par:cc});steps(face(g,-.2,-23.2,Math.PI),0,.1,3,5,'#cdb78f')}}}

/* Avicenne : seule la face est est ouverte, balcons en dalles de béton */
{const nm='fondation-avicenne',o=DET[nm];DET[nm]=(p,L)=>{o(p,L);const g=G2(p,88,-291,Math.PI,1,.98,1.2),f=face(g,6.2,0,N90),gl=facade('glass',{c:'#777',f:'#3a3632',g:'#46565e'}),cb=flat('#cfcac0'),dk=flat('#3b352e',{k:'m',m:{metalness:.55,roughness:.45}});
  for(const[y0,H]of[[5.8,13.4],[22.4,13.6]]){cube(f,0,y0+H/2,.03,33.4,H-.3,.12,gl);const h=H/4;for(let i=0;i<=4;i++)cube(f,0,y0+i*h+(i?-.12:.12),.6,33.8,.24,1.25,cb);for(let i=0;i<4;i++){for(const q of[.35,.65,.95])cube(f,0,y0+i*h+.2+q,1.16,33.6,.05,.05,dk);for(let j=0;j<=9;j++)cube(f,-16.8+j*3.733,y0+(i+.5)*h,.55,.12,h,1.05,cb)}}}}

/* Asie du Sud-Est : cage d'escalier blanche à fentes décalées, façade ouest */
{const nm='maison-des-etudiants-de-lasie-du-sud-est',o=DET[nm];DET[nm]=p=>{o(p);const f=face(G2(p,526,-34,.0524),14.6,6,N90),wh='#f3ecdb',gl=flat('#33404a',{k:'ag',m:{roughness:.15}});cube(f,0,8.2,.35,3.6,16.4,1.5,wh);cube(f,0,16.7,.4,4.3,.5,2.1,wh);cube(f,0,17.1,.4,4.9,.3,2.5,'#8c7a45');for(let i=0;i<9;i++)for(let j=0;j<3;j++)if((i+j)%2===0)cube(f,(j-1)*1,2.2+i*1.5,1.1,.55,1.35,.06,gl)}}
ST['maison-tunisie'].s.m='stone';
