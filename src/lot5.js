/* Cinquième lot : corrections d'après la visite officielle à 360° (consultée à l'écran) */
/* Honnorat : combles brisés, lucarnes à jambages de brique, arcade et parterres de buis */
Object.assign(ST['residence-andre-honnorat'],{only:[]});
DET['residence-andre-honnorat']=p=>{const g=G2(p,-81,16,-.0349),st=ST0,br={c:'#b5745c',m:'brick',t:'#ece1ca',q:1,tw:16},rf=['slate','#4c5661'],cc='#e8dcc2',BR={c:'#a9573f',m:'brick'};
  const luc=(x,z,r,y)=>{const f=face(g,x,z,r);for(const k of[-1,1])mesh(skin(new T.BoxGeometry(.5,2.5,.9),BAY*2,FL*2),facade('blank',BR),f,k*.95,y+1.25,.05);cube(f,0,y+1.2,-.9,2.2,2.5,2.4,flat('#5d6873'));WIN(f,0,y+.25,1.25,1.9,{c:cc,t:cc,f:'#f1ede2'},.3);cube(f,0,y+2.5,.1,2.7,.25,1.1,cc);frus(f,0,-.9,y+2.6,1.5,1.7,.95,.3,.6,['slate','#8d979e'])};
  for(const q of[-1,1]){const x0=q<0?-28:16,x1=x0+12,X=x0+6;BLK(g,x0,x1,-22.5,13.4,[[4.6,1,st,'tall'],[8.6,2,br,'tall']],{co:cc,band:cc,bay:3.6,pl:'#d9cdb2'});QUO(g,x0,x1,-22.5,13.4,4.8,13,'#ece1ca');cube(g,X,8.9,-4.5,12.3,.3,36.2,cc);
    frus(g,X,-4.55,13.3,6.7,18.7,8.2,2.6,14.2,rf);cube(g,X,21.55,-4.55,5,.14,28.2,'#a3acb1');for(let i=0;i<9;i++)cube(g,X,21.66,-17+i*3.1,5,.08,.12,'#8a9399');
    for(let i=0;i<8;i++)for(const k of[-1,1])luc(X+k*5.6,-19+i*4.15,k*N90,13.4);for(const k of[-1,1])for(const u of k<0?[-3.6,0,3.6]:[-2.8,2.8])luc(X+u,k>0?13:-22.1,k>0?0:Math.PI,13.4);
    for(const[u,z]of[[-3.4,-16],[3.4,-8],[-3.4,2],[3.4,9]])chim(g,X+u*.9,z,16,8,BR);
    for(const z of[-14,2]){const f=face(g,q<0?x1:x0,z,-q*N90);door(f,0,.1,1.7,3.2,'#6b3a2a');cube(f,1.7,4.3,.6,.35,.7,.35,'#c9a24a')}}
  // Arcade entre les deux pavillons
  {const f=face(g,0,2,0),S=new T.Shape([[-16,0],[16,0],[16,7.4],[-16,7.4]].map(v=>new T.Vector2(...v)));for(let i=0;i<7;i++){const u=(i-3)*4.4,r=1.65,P=new T.Path();P.moveTo(u-r,.02);P.lineTo(u-r,4);P.absarc(u,4,r,Math.PI,0,true);P.lineTo(u+r,.02);P.closePath();S.holes.push(P)}
    for(const z of[-2.2,2.2]){mesh(skin(new T.ExtrudeGeometry(S,{depth:.7,bevelEnabled:false}),BAY*2,FL*2),facade('blank',st),f,0,0,z-.35)}for(let i=0;i<=7;i++)for(const z of[-2.7,2.7]){cube(f,(i-3.5)*4.4,2.2,z,.9,4.4,.4,'#efe7d2');cube(f,(i-3.5)*4.4,4.5,z,1.1,.3,.6,'#efe7d2')}cube(f,0,7.6,0,32.4,.5,6.2,cc);cube(f,0,8.2,0,31.6,.8,5.2,'#8d979e');cube(f,0,.05,0,31,.1,5,'#cfc5ae')}};

/* Bourguiba : entrée vitrée courbe sous la calligraphie */
{const o=DET['pavillon-bourguiba'];DET['pavillon-bourguiba']=(p,L)=>{o&&o(p,L);const gl=facade('glass',{c:'#777',f:'#2f3436',g:'#53717c'});for(let i=0;i<9;i++){const t=(i-4)/4,x=356+t*11,z=-215.2+Math.abs(t)**2*1.7-.1;const m=cube(p,x,2.7,z,2.9,5.4,.5,gl);m.rotation.y=-Math.atan2(2*t*1.7/11,1)}for(let i=0;i<12;i++){const t=(i-5.5)/5.5,m=cube(p,356+t*13,5.7,-214.3+t*t*1.9,2.7,.55,2.4,'#bdb7ab');m.rotation.y=-Math.atan2(2*t*1.9/13,1)}cube(p,356,.12,-209.5,28,.2,9,'#c9c5bc')}}
