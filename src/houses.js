const BRK={c:'#a4543c',m:'brick',t:'#e4d8bf'},SLT=['slate','#5b6a78'],SLB=['slate','#4f6272'],SLD=['slate','#4a4644'],TER=['tile','#b0603f'],TBR=['tile','#7d4a38'],TGR=['tile','#2f7458'];
const N90=Math.PI/2,ST0={c:'#ddd2b8',m:'stone',t:'#efe7d2'};
/* Habillage. s : mur ; w : fenêtres ; rt/rf : toit ; b : style par bâtiment IGN ; base : rez-de-chaussée ; dorm : lucarnes ; ch : cheminées */
const ST={
'fondation-emile-et-louise-deutsch-de-la-meurthe':{s:{c:'#b8976a',m:'brick',t:'#e6dbc0',q:1},w:'win',rt:'gab',rf:TBR,qo:'#e6dbc0',cop:'#e6dbc0',pl:'#cbbfa5',ch:1,b:{main:{rf:SLT,w:'cross'}}},
'maison-des-etudiants-canadiens':{s:{c:'#8f9d92',t:'#cdd3c8'},w:'win',rt:'hip',rf:TBR,co:'#f0ece2',pl:'#7b857c'},
'fondation-biermans-lapotre':{eave:.84,fh:3.4,s:{c:'#a5533d',m:'brick',t:'#eadfc7',q:1},w:'win',rt:'mans',rf:SLT,base:{c:'#e6dac0',m:'stone',t:'#f1e8d3'},co:'#e6dac0',sc:'#e6dac0',scn:2,qo:'#e6dac0',dorm:4.6},
'maison-argentine':{s:{c:'#ece1bf',t:'#d9cca4'},w:'win',rt:'hip',rf:TER,ov:1.1,sc:'#d9cca4',scn:3,ch:1},
'maison-internationale-agroparistech':{eave:.82,fh:3.4,s:{c:'#e4e0d6',t:'#cfc8b6'},w:'win',rt:'mans',rf:SLT,co:'#e4e0d6',pl:'#b8b3a6',dorm:5,attic:{c:'#cda95f',m:'brick',t:'#e4e0d6'}},
'maison-du-japon':{fh:3.6,s:{c:'#cfc5ae',t:'#8f8878',f:'#4a4036'},w:'duo',rt:'asia',rf:['tile','#5f7168'],ov:1.6,sc:'#a59d8a',base:{c:'#8c8880',m:'stone'},baseW:'slot'},
'fondation-des-etats-unis':{fh:3.5,s:{c:'#c28c52',m:'brick',t:'#eadfc6',q:1},w:'win',rt:'hip',rf:TER,ov:1.2,co:'#e6dac0',sc:'#e6dac0',scn:3,pl:'#d9ceb6',b:{698:{s:{c:'#e6dac0',m:'stone'},w:'arch'}}},
'maison-des-etudiants-armeniens':{s:{c:'#c9a878',m:'stone',t:'#dcc39a',f:'#5b4a3a'},w:'arch',rt:'hip',rf:TBR,co:'#d8bd90',sc:'#d8bd90',scn:3,pl:'#a88a5f'},
'maison-des-etudiants-de-lasie-du-sud-est':{s:{c:'#dcae55',t:'#f2ecda',f:'#4e3a2a'},w:'cross',rt:'asia',rf:['tile','#a05a40'],ov:1.7,sc:'#f2ecda',base:{c:'#efe7d3',t:'#dcae55',f:'#4e3a2a'},baseW:'cross'},
'maison-des-etudiants-suedois':{eave:.68,fh:3.3,s:{c:'#ead6b8',t:'#f6efe0',f:'#8fb0bd'},w:'tall',rt:'none',pl:'#a9a498',co:'#f3e9d6',qo:'#f3e9d6'},
'fondation-danoise':{fh:3.5,s:{c:'#7d6560',m:'brick',t:'#efece5'},w:'tall',rt:'hip',rf:TBR,ov:1.2,bay:3.9},
'fondation-hellenique':{fh:3.9,s:{c:'#d9d0bb',m:'stone',t:'#ebe3cf'},w:'tall',rt:'none',pl:'#cbc1aa',co:'#e6dfcc'},
'fondation-rosa-abreu-de-grancher':{s:{c:'#ddd6c6',m:'stone',t:'#cabfa9',f:'#5c4a3a'},w:'win',rt:'hip',rf:TER,ov:1.7,co:'#cabfa9'},
'maison-des-provinces-de-france':{eave:.86,fh:3.35,s:{c:'#d6bb8c',m:'brick',t:'#ecdfc3'},w:'win',rt:'mans',rf:['slate','#66707a'],base:{c:'#c9562a',m:'brick',t:'#ecdfc3'},baseW:'win',attic:{c:'#c9562a',m:'brick',t:'#ecdfc3'},pl:'#e6e0d2',co:'#ece4d2',b:{avant:{s:{c:'#d6bb8c',m:'brick',t:'#ecdfc3'},w:'blank',rt:'none',fh:9}}},
'college-despagne':{fh:3.9,s:{c:'#e0cb95',m:'stone',t:'#efe0b4'},w:'win',rt:'none',co:'#efe0b4',pl:'#c5b27f'},
'maison-internationale':{eave:.76,fh:4.4,s:{c:'#b0705a',m:'brick',t:'#ece1ca',q:1,tw:16},w:'tall',rt:'mans',rf:SLB,base:ST0,baseW:'tall',co:'#e8dcc2',sc:'#e8dcc2',qo:'#ece1ca',dorm:5.8,ch:1,big:ST0},
'residence-andre-honnorat':{eave:.76,fh:4.2,lowS:{s:ST0,w:'arch',h:6},s:{c:'#b3745c',m:'brick',t:'#ece1ca',q:1,tw:16},w:'tall',rt:'mans',rf:SLB,base:ST0,baseW:'tall',co:'#e8dcc2',sc:'#e8dcc2',qo:'#ece1ca',dorm:5.4,ch:1},
'college-franco-britannique':{eave:.84,fh:3.3,s:{c:'#763529',m:'brick',t:'#e2d6be',tw:5},w:'cross',rt:'gab',rf:SLD,cop:'#c4b79d',sc:'#6f3128',scn:3,ch:1},
'fondation-de-monaco':{s:{c:'#d8c19a',m:'stone',t:'#e8d6b4'},w:'win',rt:'hip',rf:TER,ov:1.3,pl:'#b39f7b',sc:'#e8d6b4',scn:2,co:'#e8d6b4'},
'fondation-victor-lyon':{s:{c:'#99493a',m:'brick',t:'#eeeae0'},w:'duo',rt:'none',par:'#8a4133',b:{49:{s:{c:'#ebe7db',m:'stone',f:'#4a5257'},w:'cross',par:'#ebe7db'}},tall:{h:17,s:{c:'#ebe7db',m:'stone',f:'#4a5257'},w:'slot',par:'#ebe7db'}},
'maison-des-eleves-ingenieurs-des-arts-et-metiers':{s:{c:'#c4b39a',m:'panel',t:'#dcd0ba'},w:'sq',par:'#d8ccb5',b:{668:{s:{c:'#cbb49c',m:'panel',t:'#e0d3bd'},w:'duo'}}},
'maison-des-afriques-lucien-paye':{s:{c:'#d3bd92',m:'stone',t:'#e3d2ab'},w:'duo',rt:'none',co:'#e3d2ab',sc:'#e3d2ab',pl:'#b39c70'},
'maison-du-maroc':{s:{c:'#eee9dc',t:'#f7f4ea'},w:'win',rt:'hip',rf:TGR,ov:1.3,pl:'#b9b09d',co:'#f3efe4'},
'maison-du-mexique':{s:{c:'#e3e2dc',m:'panel'},w:'duo',par:'#d2d1ca',b:{611:{w:'blank'},893:{w:'blank'},894:{w:'blank'}}},
'maison-tunisie':{s:{c:'#ebe3d0',t:'#ddd3bb'},w:'duo',par:'#ddd3bb'},
'maison-de-norvege':{s:{c:'#80382d',m:'brick',t:'#e9e6dd',tw:5},w:'sq',par:'#d9d6cc'},
'maison-heinrich-heine-fondation-de-lallemagne':{s:{c:'#cdb27c',m:'panel',f:'#4b5257'},w:'band',par:'#dcd2b4',b:{675:{s:{c:'#cdb27c',f:'#4b5257'},w:'glass',par:'#e4e0d4'},676:{s:{c:'#cdb27c',f:'#4b5257'},w:'glass',par:'#e4e0d4'}}},
'maison-des-industries-agricoles-et-alimentaires':{s:{c:'#e9e6dc'},w:'band',par:'#d9d5c8',base:{c:'#c98f84',m:'stone'},baseW:'cross'},
'maison-du-cambodge':{s:{c:'#e2dccb',m:'stone',t:'#eee9da'},w:'duo',par:'#eee9da'},
'maison-de-litalie':{s:{c:'#dfbcab',t:'#ede2cf'},w:'win',rt:'hip',rf:TER,ov:1,pl:'#b9a893',co:'#e9dcc6'},
'maison-du-bresil':{b:{692:{s:{c:'#a3917a',m:'rubble'},w:'blank',par:'#a7a195'},693:{s:{c:'#a7a195',m:'concrete',f:'#77736a'},w:'glass',par:'#a7a195'}},only:['693']},
'maison-du-liban':{s:{c:'#b9b6ac',m:'concrete'},w:'lib',par:'#cfccc2',b:{682:{w:'glass'}}},
'maison-du-portugal-andre-de-gouveia':{s:{c:'#c3c6ca',m:'panel'},w:'sq',par:'#aeb1b5',b:{680:{s:{c:'#c99f42'},w:'gold',par:'#8f7434'}}},
'maison-inde':{s:{c:'#e2dfd4',f:'#e9e6dc'},w:'inde',par:'#d9d5c8',b:{3:{s:{c:'#6b3a46',m:'panel',f:'#c9c2b8'},w:'win',par:'#6b3a46'},700:{s:{c:'#8a6a5e',f:'#e9e6dc'},w:'tall',par:'#8a6a5e'},701:{s:{c:'#8a6a5e',f:'#e9e6dc'},w:'glass'}}},
'fondation-avicenne':{b:{678:{s:{c:'#8f8b80',m:'concrete'},w:'band',par:'#a5a196'}},only:['678']},
'maison-de-lile-de-france':{s:{c:'#e6e7e6',m:'panel',f:'#59626a'},w:'duo',par:'#d5d6d4'},
'maison-de-la-coree':{s:{c:'#e6e7e5'},w:'louv',par:'#efefec'},
'residence-julie-victoire-daubie':{s:{c:'#9fb4bf',f:'#ccd5d8'},w:'jvd',par:'#cfd6d8'},
'pavillon-bourguiba':{s:{c:'#24262b'},w:'khat',top:'#4d4d50',smooth:1},
'maison-des-etudiants-de-la-francophonie':{s:{c:'#b3b4b2',m:'concrete',f:'#8a5b34',tw:0},w:'sq',par:'#c6c6c3'},
'maison-degypte':{s:{c:'#d5b98a',m:'panel'},w:'glyph',par:'#cbb68f'},
'maison-des-etudiants-chinois':{s:{c:'#a0998f',m:'brick'},w:'brise',par:'#d8d4d6',smooth:1,b:{42:{w:'glass'},44:{w:'glass'}}},
'fondation-suisse':{only:[]},'college-neerlandais':{only:[]}
};
const inP=(q,x,z,m=0)=>{if(q.k==='r'){const c=Math.cos(q.a),s=Math.sin(q.a),X=x-q.c[0],Z=z-q.c[1];return Math.abs(X*c+Z*s)<q.w/2-m&&Math.abs(-X*s+Z*c)<q.d/2-m}let c=false;for(let i=0,j=q.o.length-1;i<q.o.length;j=i++){const[a,b]=q.o[i],[e,f]=q.o[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c};
/* Rectangle issu du laser → bâtiment à toit */
function rbox(p,q,S,all){
  const s=S.s,fl=Math.max(1,Math.round(q.h/(S.fh||3.15))),r=-q.a,[x,z]=q.c,big=S.big&&q.w*q.d>1500,wl=big?S.big:s,rise=Math.max(.6,q.t-q.h),flat0=S.rt==='none'||rise<.7&&S.rt!=='asia'||q.low;
  const o={r,bay:S.bay,co:S.co,sc:q.low?0:S.sc,scn:S.scn,pl:S.pl,qo:q.low||q.w<7?0:big?0:S.qo,par:S.par||S.co||s.c,nk:1,h:q.h,top:S.top};
  if(!flat0)Object.assign(o,{rf:S.rf,rt:S.rt,rh:S.rt==='mans'?rise*.82:S.rt==='gab'?Math.max(rise,Math.min(q.w,q.d)*.5):S.rt==='asia'?Math.max(1.4,rise*.8):rise,rh2:rise*.25,ov:S.ov,cop:S.cop,np:1});
  if(S.base&&fl>2&&!q.low){const f1=1,h1=q.h/fl;box(p,x,z,q.w,q.d,f1,S.base,S.baseW||'arch',{r,h:h1+.02,np:1,pl:S.pl,bay:S.bay});const at=S.attic?1:0;box(p,x,z,q.w,q.d,fl-1-at,wl,S.w,{...o,y:h1,h:q.h-h1*(1+at),pl:0,...(at?{rf:0,np:1,co:0}:{})});if(at)box(p,x,z,q.w,q.d,1,S.attic,'win',{...o,y:q.h-h1,h:h1,pl:0,sc:0})}
  else if(S.attic&&fl>2&&!q.low){const h1=q.h/fl;box(p,x,z,q.w,q.d,fl-1,wl,S.w,{...o,h:q.h-h1,rf:0,np:1,co:0});box(p,x,z,q.w,q.d,1,S.attic,'win',{...o,y:q.h-h1,h:h1,pl:0,sc:0})}
  else box(p,x,z,q.w,q.d,fl,wl,S.w,o);
  const c=Math.cos(q.a),sn=Math.sin(q.a),W=(u,v)=>[x+u*c-v*sn,z+u*sn+v*c],free=(X,Z)=>!all.some(k=>k!==q&&k.h>q.h-4&&inP(k,X,Z,-.8));
  if(S.dorm&&!flat0&&Math.min(q.w,q.d)>7){for(const[L,D,ax]of[[q.w,q.d,0],[q.d,q.w,1]])for(const k of[-1,1]){const n=Math.floor((L-3)/S.dorm);for(let i=0;i<n;i++){const t=(i-(n-1)/2)*S.dorm,e=D/2-(S.dk?.4:.9),[X,Z]=ax?W(k*e,t):W(t,k*e),[X2,Z2]=ax?W(k*(D/2+1.4),t):W(t,k*(D/2+1.4));if(!free(X2,Z2))continue;const a=r+(ax?(k>0?N90:-N90):(k>0?0:Math.PI));if(S.dk)pdorm(p,X,q.h-.4,Z,a);else dorm(p,X,q.h+.5,Z,a,big?S.big:S.base||s,S.rf,{h:Math.min(2.5,rise*.62)})}}}
  if(S.ch&&!flat0&&Math.max(q.w,q.d)>11){const L=q.w>q.d,m=Math.max(q.w,q.d);for(const k of[-.3,.3]){const[X,Z]=L?W(m*k,1.4):W(1.4,m*k);chim(p,X,Z,q.h+rise*.45,rise*.75+1.6,S.s.m==='brick'?S.s:{c:'#cdbf9d'})}}
}
function pdorm(p,x,y,z,a){const o1={c:'#b85a35',m:'brick',t:'#ecdfc3'},g=new T.Group();g.position.set(x,y,z);g.rotation.y=a;p.add(g);box(g,0,0,2.8,2.2,0,o1,'win',{h:4.2,np:1,bay:2.8});const c=cyl(g,0,0,1.4,2.3,facade('blank',{c:'#c9a566',m:'brick'}),0);c.position.y=4.2;c.rotation.x=N90;const e=cyl(g,0,1.15,.75,.25,'#d8752f',0);e.position.y=4.2;e.rotation.x=N90}
function ppoly(p,q,S){if(S.lowS&&q.low){S={...S,...S.lowS};q={...q,h:S.lowS.h||q.h}}const fl=S.lowS&&q.low?1:Math.max(1,Math.round(q.h/(S.fh||3.15)));let S1=S.tall&&q.h>S.tall.h?{...S,...S.tall}:S;const top=S1.top||'#a9a498';
  if(S1.base&&fl>2){const h1=q.h/fl;prism(p,q.o,h1,facade(S1.baseW,S1.base),0,0,0,top,{fl:1,holes:q.i});prism(p,q.o,q.h-h1,facade(S1.w,S1.s),h1,0,0,top,{fl:fl-1,holes:q.i,par:S1.par,co:S1.co})}
  else prism(p,q.o,q.h,facade(S1.w,S1.s),0,0,0,top,{fl,holes:q.i,par:S1.par,co:S1.co,smooth:S1.smooth})}
/* Détails relevés sur photo, en coordonnées du campus (x ouest, z nord) */
const near=(L,x,z)=>L.reduce((a,b)=>{const c=q=>q.k==='r'?q.c:[q.o.reduce((s,v)=>s+v[0],0)/q.o.length,q.o.reduce((s,v)=>s+v[1],0)/q.o.length],d=q=>{const[u,v]=c(q);return Math.hypot(u-x,v-z)};return d(b)<d(a)?b:a});
const obb=q=>{let best=null;const P=q.o;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],t=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(t),s=Math.sin(t);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,z]of P){const u=x*c+z*s,v=-x*s+z*c;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}const A=(x1-x0)*(y1-y0);if(!best||A<best.A-.5){const u=(x0+x1)/2,v=(y0+y1)/2;best={A,a:t,c:[u*c-v*s,u*s+v*c],w:x1-x0,d:y1-y0}}}if(best.w<best.d){best.a+=N90;[best.w,best.d]=[best.d,best.w]}while(best.a>N90)best.a-=Math.PI;while(best.a<=-N90)best.a+=Math.PI;return best};
const G2=(p,x,z,r=0,sx=1,sy=1,sz=1)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;g.scale.set(sx,sy,sz);p.add(g);return g};
const front=(p,q,k=1)=>G2(p,q.c[0]-Math.sin(q.a)*q.d/2*k,q.c[1]+Math.cos(q.a)*q.d/2*k,-q.a+(k<0?Math.PI:0));
const OLD={
'fondation-suisse':p=>{const s={c:'#a8aaa6',m:'panel',f:'#3b4248'},rb={c:'#a08a6e',m:'rubble'};for(let i=0;i<6;i++){const m=new T.CylinderGeometry(1.7,.95,4.4,14);m.scale(1,1,.7);mesh(m,flat('#b9b5ab'),p,-18+i*7.2,2.2,-2)}
  box(p,0,-2,45,9,4,s,'small',{y:4.4,np:1,h:13.2,bay:4.6,south:'glass',ss:{c:'#a8aaa6',f:'#30383d',g:'#50697a'},end:'blank'});cube(p,0,17,-6.6,45,1.9,.3,flat('#b4b5b0'));cube(p,0,4.6,-2,45.3,.5,9.3,'#c6c3b9');
  const c=[[.2,2],[4.8,2],[5.2,5.2],[6.6,6.6],[8.8,7]];c.push([8.8,11.4]);for(let i=1;i<=8;i++){const a=i/8;c.push([8.8-a*8.6,11.4-Math.sin(a*1.57)*2.6])}prism(p,c,20.5,facade('blank',s),0);cube(p,8.85,10,9.2,.3,19,4.2,facade('louv',{c:'#8d9396'}));
  const h=[];for(let i=0;i<=12;i++){const a=i/12;h.push([-17+a*13,11+Math.sin(a*3.14)*3.4])}h.push([1,14],[1,3],[-17,3]);},
'maison-du-bresil':p=>{const s={c:'#a7a195',m:'concrete',f:'#3b4248'},rb={c:'#a3917a',m:'rubble'};for(let i=0;i<8;i++){const g=new T.CylinderGeometry(.9,.55,5.4,4);g.rotateY(N90/2);g.scale(1.5,1,5.4);mesh(g,flat('#a39d91'),p,-26+i*7.5,2.7,0)}cube(p,0,5.5,0,60,.7,11.4,'#aea89c');
  box(p,0,0,60,11,5,s,'small',{y:5.8,south:'log',end:'blank',np:1,bay:4});box(p,-6,6.6,17,2.6,5,s,'log',{y:5.8,np:1});box(p,8,8,7,6,0,s,'blank',{h:25,np:1});box(p,-22,0,8,6,0,s,'blank',{y:21,h:2.6,np:1});box(p,14,-1,16,7,0,s,'band',{y:21,h:2.6,np:1});
  prism(p,[[-22,8],[-4,9],[4,14],[5,25],[-12,28],[-25,21]],5,facade('blank',rb),0,0,0,'#7f5f50');cube(p,-3,5.1,27.3,1,0,1,'#999');{const d=cube(p,-7.2,2.4,27.2,2.2,4.8,.3,'#e2bd2a',.2);const e=cube(p,1,3,26.1,3.6,2.4,1,'#c33a4c',.2)}prism(p,[[2,-6.5],[22,-6.5],[25,-19],[8,-23]],3.8,facade('glass',{...s,f:'#77736a'}),0,0,0,'#7f5f50')},
'fondation-avicenne':p=>{const m=flat('#3b352e',{k:'m',m:{metalness:.55,roughness:.45}});for(const z of[-14,0,14]){for(const x of[-7,7])cube(p,x,19,z,1.5,38,1.7,m);for(const y of[20,37.1])cube(p,0,y,z,16,1.9,1.7,m)}for(const x of[-7,7])for(const y of[5.6,19.8,22,37])cube(p,x*.98,y,0,.7,.8,30,m);
  const s={c:'#bfb69f'};for(const y of[5.8,22.4]){box(p,0,0,12.4,34,4,s,'avi',{y,np:1,bay:3.1,h:y>9?13.6:13.4});cube(p,0,y+13.6,0,12.9,.5,34.6,'#d3cbb6')}box(p,0,0,7,12,0,s,'glass',{h:5.6,np:1});
  const st=flat('#6c6354',{k:'st',m:{metalness:.2,side:T.DoubleSide}});for(let i=0;i<84;i++){const a=i*.42;cube(p,-9.8+Math.cos(a)*1.7,.8+i*.42,-2.6+Math.sin(a)*1.7,3,.22,1.2,st,-a);if(i%2){const r=cube(p,-9.8+Math.cos(a)*3.1,1.3+i*.42,-2.6+Math.sin(a)*3.1,.18,1.15,2.5,st,-a)}}cyl(p,-9.8,-2.6,.4,37,m)}
};
const DET={
'fondation-emile-et-louise-deutsch-de-la-meurthe':(p,L)=>{const st={c:'#dccfb2',m:'stone',t:'#efe6d0'},s={c:'#b8976a',m:'brick',t:'#e6dbc0',q:1};
},
'maison-des-etudiants-canadiens':(p,L)=>{const m=L.find(q=>q.k==='r'&&q.d<15),pk={c:'#c4596a',t:'#f3efe6'},wh={c:'#f0ece2'};const g=G2(p,...m.c,-m.a),w=27;box(g,0,0,w,m.d+.8,3,pk,'win',{np:1,h:m.h-3.1});box(g,0,0,w,m.d+.8,1,wh,'win',{np:1,y:m.h-3.1,h:3.1});for(const k of[-1,1])for(let i=-3;i<4;i+=1.5)for(const f of[1,2])cube(g,i*3.4,f*FL+.7,k*(m.d/2+.8),2.1,.7,.7,'#f3efe6')},
'fondation-biermans-lapotre':(p,L)=>{const b={c:'#a5533d',m:'brick',t:'#eadfc7',q:1},st={c:'#e6dac0',m:'stone',t:'#f1e8d3'},R=L.filter(q=>q.k==='r'),m=R[0];for(const k of[1,-1]){const g=front(p,m,k),h=m.h;box(g,0,.3,12,2.4,7,b,'cross',{h:h+.4,np:1,qo:'#e6dac0'});gable(g,0,.6,12,1.2,h+.2,7.4,SLT,b,0,0,{ax:'z',step:'#eadfc7'});for(const x of[-6.6,6.6])turret(g,x,.8,1.5,4,st,'slot',7,SLT,h-10);if(k>0){cyl(g,0,1.5,1.3,.4,'#f5f2e8',h+2.4).rotation.x=N90;door(g,0,1.7,3.2,5)}}
  for(const q of R.slice(1)){const c=q.w>q.d?0:1;for(const k of[-1,1]){const g=c?front(p,q,k):G2(p,q.c[0]+Math.cos(q.a)*q.w/2*k,q.c[1]+Math.sin(q.a)*q.w/2*k,-q.a+k*N90),X=q.c[0]+(c?-Math.sin(q.a)*(q.d/2+2)*k:Math.cos(q.a)*(q.w/2+2)*k),Z=q.c[1]+(c?Math.cos(q.a)*(q.d/2+2)*k:Math.sin(q.a)*(q.w/2+2)*k);if(R.some(t=>t!==q&&inP(t,X,Z)))continue;gable(g,0,0,c?q.w:q.d,1.1,q.h,7,SLT,b,0,0,{ax:'z',step:'#eadfc7'})}}
  const g=G2(p,...m.c);cone(g,0,0,2.4,9,m.t-.4,SLT,8)},
'maison-argentine':(p,L)=>{const g=front(p,L[0]);box(g,0,1.4,22,3,1,{c:'#ece1bf',t:'#d9cca4'},'arch',{np:1});hip(g,0,1.6,23,4,FL,1,TER,.5)},
'maison-internationale-agroparistech':(p,L)=>{const m=L[0],g=G2(p,...m.c);cyl(g,0,0,1.6,3.4,'#ece8de',m.t-.6);cone(g,0,0,2.3,5,m.t+2.7,SLT,8)},
'fondation-des-etats-unis':(p,L)=>{const w={c:'#e6dac0',m:'stone',t:'#eadfc6',f:'#8d3230'};const m=L[0],h=m.h,g=front(p,m);for(const x of[-m.w/2+4,m.w/2-4])turret(g,x,.4,3.3,7,w,'cross',2,TER,h-21.6,8);for(const q of L.filter(q=>q.k==='r'&&q.d>30)){const f=front(p,q,-1);turret(f,0,.2,3.4,6,w,'cross',2,TER,0,8)}},
'maison-des-etudiants-armeniens':(p,L)=>{const s={c:'#c9a878',m:'stone',t:'#dcc39a',f:'#5b4a3a'},q=L[0];for(const k of[1,-1]){const g=front(p,q,k);box(g,0,.4,7.6,2.4,5,s,'arch',{np:1,h:q.h});gable(g,0,.4,7.6,3,q.h,5,TBR,s,.2,0,{ax:'z',cop:'#dcc39a'});door(g,0,1.8,2.4,4.2)}},
'maison-des-etudiants-suedois':(p,L)=>{const q=L[0],g=G2(p,...q.c,-q.a),e=q.h;/* le grand toit occupe les deux derniers niveaux */
  frus(g,0,0,e+.1,q.w/2+.6,q.d/2+.6,5.6,q.w/2-2.6,q.d/2-2.6,TBR);frus(g,0,0,e+5.6,q.w/2-2.6,q.d/2-2.6,2,2,.05,TBR);for(const x of[-4,0,4])for(const k of[-1,1]){for(const[r,l,c]of[[.85,1.3,flat('#f4eddd')],[.6,1.5,flat('#71828c',{k:'g',m:{roughness:.15}})]]){const m=cyl(g,x,k*(q.d/2-.5),r,l,c,0,r,20);m.position.y=e+2;m.rotation.x=N90}}for(const x of[-4.6,4.6])chim(g,x,0,e+6,3.4,{c:'#ead6b8'})},
'fondation-danoise':(p,L)=>{const q=L[0];for(const k of[1,-1]){const g=front(p,q,k);dorms(g,2,5.5,0,q.h+.2,-1.6,{c:'#e6e1d6'},TBR,{h:1.9});if(k>0){door(g,0,.3,2,3.4,'#d9d6cc');steps(g,0,.6,4.6,4)}}},
'fondation-hellenique':(p,L)=>{const q=L[0],g=front(p,q,1),s=1;g.scale.set(.56,.86,.4);cube(g,0,.8,3,17,1.6,8,'#b3aa95');steps(g,0,7,12,8,'#c4bba6');cols(g,0,5.4,4,4,.7,7.4,'#e4dcc8',1.6);for(const x of[-6,6])cyl(g,x,2.4,.7,7.4,'#e4dcc8',1.6,.6);cube(g,0,9.7,3,15,1.4,7.4,'#e4dcc8');cube(g,0,10.6,3,16,.45,8.2,'#efe8d6');gable(g,0,3,15,7,10.8,2.6,['tile','#b9a88a'],{c:'#e4dcc8',m:'stone'},.4,0,{ax:'z'});const b=G2(p,...q.c,-q.a);for(const[y,t]of[[q.h-3.7,.75],[q.h-.9,.45]]){cube(b,0,y,0,q.w+.24,t,q.d+.24,'#5f7fa8');for(const e of[-1,1]){cube(b,0,y+e*t/2,0,q.w+.34,.1,q.d+.34,'#d9b45e');}const st=1.1;for(let i=0;i<(q.d-1)/st;i++)for(const k of[-1,1])cube(b,k*(q.w/2+.14),y,-q.d/2+.8+i*st,.08,t*.5,.42,i%2?'#d9b45e':'#efe6cf');for(let i=0;i<(q.w-1)/st;i++)for(const k of[-1,1])cube(b,-q.w/2+.8+i*st,y,k*(q.d/2+.14),.42,t*.5,.08,i%2?'#d9b45e':'#efe6cf')}},
'fondation-rosa-abreu-de-grancher':(p,L)=>{const q=L[0],s={c:'#ddd6c6',m:'stone'},g=front(p,q,-1),h=q.h;box(g,0,.2,q.w+3,2.6,5,s,'blank',{h:h+.3,np:1});const c=[[-5,0]];for(let i=0;i<=10;i++){const a=Math.PI-i/10*Math.PI;c.push([Math.cos(a)*5,2.6+Math.sin(a)*2.2])}c.push([5,0]);mesh(skin(new T.ExtrudeGeometry(new T.Shape(c.map(v=>new T.Vector2(...v))),{depth:1.4,bevelEnabled:false}),BAY*2,FL*2),facade('blank',s),g,0,h-.4,.2);
  cube(g,0,4,1.7,6.8,8,.6,'#cabfa9');cube(g,0,2.8,1.9,2.6,5.6,.7,'#33302c');for(const x of[-2.4,2.4])cyl(g,x,2.3,.38,6.6,'#d6ccb8',0,.34);cube(g,0,7,2.3,6.4,.6,1.1,'#d6ccb8');cube(g,0,9.8,1.6,1.9,2.6,.4,'#33302c');cube(g,0,8.5,2,2.8,.9,.9,'#3b3a37');for(const x of[-6,6])for(const y of[4.4,8.4,12.4]){const m=cyl(g,x,1.6,1.05,.3,'#c9bda6',0,1.05,20);m.position.y=y;m.rotation.x=N90}steps(g,0,2.8,8,5)},
'maison-des-provinces-de-france':(p,L)=>{
  const R=L.filter(q=>q.k==='r'),red={c:'#c9562a',m:'brick'},yel={c:'#d6bb8c',m:'brick',t:'#ecdfc3'},rf=['slate','#566474'],AR=[['#b3202b','#e8b52a'],['#24468f','#e8b52a'],['#e8b52a','#b3202b'],['#e9e4d6','#24468f'],['#2f5fa8','#e9e4d6']];let n=0;
  // Travée saillante coiffée d'un pignon arrondi à blason
  const bay=(X,Z,a,h)=>{const g=G2(p,X,Z,a);for(const x of[-1.75,1.75])mesh(skin(new T.BoxGeometry(.75,h-1.3,.7),BAY*2,FL*2),facade('blank',red),g,x,(h-1.3)/2+1.3,.2);box(g,0,.05,2.8,.6,6,yel,'win',{y:1.3,h:h-1.3,np:1,bay:2.8});
    const s=new T.Shape();s.moveTo(-1.9,0);s.lineTo(-1.9,2.9);s.quadraticCurveTo(-1.5,3,-1.35,3.7);s.absarc(0,4.5,1.45,Math.PI*1.08,-Math.PI*.08,true);s.quadraticCurveTo(1.5,3,1.9,2.9);s.lineTo(1.9,0);s.closePath();mesh(skin(new T.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false}),BAY*2,FL*2),facade('blank',{c:'#cbbb98',m:'stone'}),g,0,h,-.2);
    cube(g,0,h+1.5,-1.6,3.2,3,2.8,flat('#566474'));box(g,0,.45,1.9,.2,0,{c:'#cbbb98',m:'stone',t:'#ecdfc3'},'win',{y:h+.35,h:2.5,bay:1.9,np:1});const[c1,c2]=AR[n++%5];for(const[r,z,c]of[[1.08,.5,'#8a7443'],[.98,.58,c1]]){const m=cyl(g,0,z,r,.12,c,0,r,24);m.position.y=h+4.5;m.rotation.x=N90}for(const x of n%2?[-.42,0,.42]:[0]){cube(g,x,h+4.5,.66,n%2?.2:.34,1.5,.06,c2)}if(!(n%2))cube(g,0,h+4.5,.66,1.5,.34,.06,c2)};
  // Lucarnes d'ardoise sur deux rangs, groupées
  const group=(X,Z,a,h,k)=>{const g=G2(p,X,Z,a);for(let i=0;i<k;i++){const x=(i-(k-1)/2)*2.1;for(const[y,z,w]of[[.45,.15,1.75],[3.2,-.72,1.65]]){box(g,x,z-.9,w,2.4,0,{c:'#566474',f:'#f4f2ec'},'win',{y:h+y,h:1.95,bay:w,np:1});const m=cube(g,x,h+y+2.12,z-.85,w+.35,.14,2.9,'#8f9aa3');m.rotation.x=.16}}};
  for(const q of R)for(const k of[-1,1]){const lg=q.w>q.d,M=lg?q.w:q.d,D=lg?q.d:q.w,a=lg?q.a:q.a+N90,nx=-Math.sin(a)*k,nz=Math.cos(a)*k,at=t=>[q.c[0]+Math.cos(a)*t+nx*D/2,q.c[1]+Math.sin(a)*t+nz*D/2],ok=t=>{const[x,z]=at(t);return!R.some(u=>u!==q&&inP(u,x+nx*1.6,z+nz*1.6,-1.6))},ry=-a+(k<0?Math.PI:0),m=Math.max(2,Math.round(M/11.6)),st=M/m;
    for(let i=0;i<=m;i++){const t=(i-m/2)*st*(1-5/M);if(ok(t))bay(...at(t),ry,q.h);if(i<m){const u=((i+.5)-m/2)*st*(1-5/M);if(ok(u-2)&&ok(u+2))group(...at(u),ry,q.h,3)}}
    for(const t of[-M*.36,M*.36])if(k>0&&ok(t)){const[x,z]=at(t);chim(p,x-nx*2.6,z-nz*2.6,q.h+1,8.2,red)}}
  // Avant-corps d'entrée, côté parc
  const A=L.find(q=>q.b==='avant'),b=obb(A),z0=Math.min(...A.o.map(v=>v[1])),cx=b.c[0],W=Math.min(b.w,18.5),g=G2(p,cx,z0,Math.PI-b.a),H=A.h;
  cube(g,0,H-.35,-1,W+1.4,1.5,4,'#ece4d2');cube(g,0,H+.55,-1,W+2.2,.35,4.8,'#f3ecdc');cube(g,0,.75,.1,W+.5,1.5,.5,'#e6e0d2');
  {const[c,x]=cvs(1024,64);x.fillStyle='#ece4d2';x.fillRect(0,0,1024,64);x.fillStyle='#8f846e';x.font='600 34px Jost,Futura,sans-serif';x.textAlign='center';x.fillText('MAISON  DES  PROVINCES  DE  FRANCE',512,44);const m=new T.Mesh(new T.PlaneGeometry(10.5,.66),new T.MeshStandardMaterial({map:tex(c,1),roughness:.9}));m.position.set(0,H-.4,1.02);g.add(m)}
  for(const q of[-1,1]){const x=q*W*.31;mesh(skin(new T.BoxGeometry(3.4,H-2.8,.35),BAY*2,FL*2),facade('blank',red),g,x,(H-2.8)/2+1.5,.12);for(const y of[2.9,5.7]){box(g,x,.33,2.2,.14,0,{c:'#c9562a',m:'brick',t:'#ecdfc3'},'cross',{y:y-1.2,h:2.4,bay:2.2,np:1});cube(g,x,y-1.05,.36,2,.16,.25,'#ecdfc3')}for(const u of[W*.17,W*.45])cube(g,q*u,(H-1.1)/2+.6,.35,1.1,H-1.2,.8,facade('blank',yel));cyl(g,q*1.75,.75,.5,H-2.6,facade('blank',yel),1.4,.48);cube(g,q*1.75,H-1.35,.75,1.2,.35,1.2,'#c9562a')}
  cube(g,0,1.4+(H-2.8)/2,.02,2.9,H-2.9,.2,facade('glass',{c:'#333',f:'#2b2f31',g:'#3a4a4a'}));for(let i=0;i<8;i++)cube(g,0,(8-i)*.17-.09,1.1+i*.42,9+i*.55,.17,.46,'#9a5a44');
  // Arcades de brique qui relient l'entrée aux ailes
  for(const q of[-1,1]){const x1=q*W/2,X=cx-(q)*0,side=R.filter(r=>r.d>30).map(r=>Math.abs(r.c[0]-cx)-r.w/2),len=Math.min(...side)-W/2+.4;if(!(len>3))continue;const s=new T.Shape([[0,0],[len,0],[len,6],[0,6]].map(v=>new T.Vector2(...v))),k=3,w=len/k;for(let i=0;i<k;i++){const c=(i+.5)*w,r=w*.38,P=new T.Path();P.moveTo(c-r,.02);P.lineTo(c-r,3.1);P.absarc(c,3.1,r,Math.PI,0,true);P.lineTo(c+r,.02);P.closePath();s.holes.push(P)}
    const f=new T.Group();f.position.set(q>0?W/2:-W/2-len,0,-1.6);g.add(f);mesh(skin(new T.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false}),BAY*2,FL*2),facade('blank',red),f,0,0,0);cube(f,len/2,6.1,.35,len,.3,1.3,'#ddd2ba');for(let i=1;i<k;i++){const m=cyl(f,i*w,.75,.42,.1,AR[i][1],0,.42,18);m.position.y=5.05;m.rotation.x=N90}}
},
'college-despagne':(p,L)=>{const c='#e0cb95',s={c,m:'stone',t:'#efe0b4'};for(const q of L.filter(q=>q.h>25.4&&q.k==='p')){const b=obb(q);if(b.w*b.d<34)continue;const g=G2(p,...b.c,-b.a);for(const i of[-1,1])for(const j of[-1,1]){cube(g,i*(b.w/2-.4),q.h+1,j*(b.d/2-.4),.7,1.6,.7,c);cone(g,i*(b.w/2-.4),j*(b.d/2-.4),.5,2,q.h+1.7,['flat',c])}}},
'maison-internationale':(p,L)=>{const st=ST0,rf=SLB,z0=-79.5;for(const[x,h]of[[-93.6,17.6],[-59.8,17.6]]){box(p,x,z0,6.6,6.6,6,st,'slot',{np:1,h,co:'#efe7d2'});cone(p,x,z0,5,11.5,h,rf,4)}cone(p,-50.5,-88.5,2.6,9,23.5,rf,8);
  box(p,-76.6,z0-.6,26,3.6,1,st,'arch',{h:4.4,par:'#efe7d2',nk:1});box(p,-76.6,z0-2,9,3,3,st,'arch',{h:14.2,np:1,co:'#efe7d2'});hip(p,-76.6,z0-6,10,12,14.2,8.5,rf,.4);door(p,-76.6,z0+1.3,3,4);steps(p,-76.6,z0+1.8,14,8);
  const hd=flat('#3f6b35'),cx=-82,cz=-13;for(const r of[2.6,4.4,6.2,8])for(let i=0;i<8;i++){const g=new T.TorusGeometry(r,.38,5,7,.62);g.rotateX(-N90);mesh(g,hd,p,cx,.5,cz,i*Math.PI/4+(r%2)*.4)}},
'residence-andre-honnorat':(p,L)=>{},
'college-franco-britannique':(p,L)=>{const s={c:'#763529',m:'brick',t:'#e2d6be',tw:5},rf=SLD,R=L.filter(q=>q.k==='r'),gb=(g,x,w,h)=>{box(g,x,-.2,w,2.6,6,s,'cross',{np:1,h});gable(g,x,-1.8,w,6,h,w*.72,rf,s,.1,0,{ax:'z',cop:'#c4b79d'});cube(g,x,h+1.5,1.2,1.6,2,.2,'#e2d6be')};
  for(const q of R.slice(0,3)){const lg=q.w>q.d;for(const k of[-1,1])for(const t of lg?[-.4,-.19,.19,.4]:[-.3,0,.3]){const M=lg?q.w:q.d,D=lg?q.d:q.w,a=lg?q.a:q.a+N90,nx=-Math.sin(a)*k,nz=Math.cos(a)*k,X=q.c[0]+Math.cos(a)*t*M+nx*D/2,Z=q.c[1]+Math.sin(a)*t*M+nz*D/2;if(R.some(u=>u!==q&&inP(u,X+nx*2.5,Z+nz*2.5,-2)))continue;gb(G2(p,X,Z,-a+(k<0?Math.PI:0)),0,5.6,q.h)}}
  gb(front(p,R[0]),0,6.4,R[0].h);TOURFB(p,s,rf)},
'fondation-suisse':(p,L)=>{const a=15.4*Math.PI/180,c=[-402.5,-111.6];OLD['fondation-suisse'](G2(p,c[0]-Math.sin(a)*2,c[1]+Math.cos(a)*2,-a,.96,.93,1));const q=L.find(q=>q.b==='706');if(q){prism(p,q.o,3.7,facade('blank',{c:'#a08a6e',m:'rubble'}),0,0,0,'#8f8b81');prism(p,q.o,.6,facade('blank',{c:'#d6d3c9'}),3.6,0,0,'#9a968c');const A=[-399,-89.5],B=[-397.1,-96.5],f=face(p,-398.05,-93,Math.atan2(7,1.9));cube(f,0,1.8,.05,6.6,3.5,.3,facade('glass',{c:'#777',f:'#33373a',g:'#4a5c64'}))}},
'maison-du-bresil':(p,L)=>{const m=L.filter(q=>q.b==='694').map(obb).sort((a,b)=>b.A-a.A)[0];OLD['maison-du-bresil'](G2(p,...m.c,-m.a,m.w/60,.99,1))},
'fondation-avicenne':(p,L)=>OLD['fondation-avicenne'](G2(p,88,-291,Math.PI,1,.98,1.2)),
'maison-du-mexique':(p,L)=>{const v={c:'#e3e2dc',f:'#2f3a46',g:'#2f4a78'},x=-173.2,z=-49.6;cube(p,x+2.6,13,z,2.6,19,.4,facade('glass',v));for(let i=1;i<7;i++)cube(p,x+2.6,i*3.1+2.4,z+.3,2.6,1,.3,'#cf5f2b');for(const u of[1.1,4.1])cube(p,x+u,14.5,z+.2,.3,16,.6,'#d9d8d2');const m=cube(p,x,5,z+7,13,.6,7,'#eceae2');m.rotation.x=-.12;for(const u of[-4.6,4.6])cube(p,x+u,2.4,z+8,.3,4.8,.3,'#35393c');steps(p,x,z+10,15,7)},
'maison-tunisie':(p,L)=>{const q=L[0];const zs=Math.max(...q.o.map(v=>v[1])),xs=(t=>t.reduce((s,v)=>s+v[0],0)/t.length)(q.o.filter(v=>v[1]>zs-1.5))+3;for(let i=0;i<26;i++){const k=i/26;mesh(new T.TorusGeometry(.7+rnd()*.9,.13,6,14,4+rnd()*2),flat('#cc6438'),p,xs+(rnd()-.5)*4*(.25+k),2+k*14,zs+.35).rotation.z=rnd()*6}},
'maison-du-cambodge':(p,L)=>{const s={c:'#e2dccb',m:'stone',t:'#eee9da'},g=G2(p,-16,-324.6);box(g,0,27,28,4,0,s,'blank',{h:15.6,co:'#eee9da',np:1});for(const x of[-9.5,-4.7,0,4.7,9.5])cube(g,x,2.9,29.2,3.7,5.2,.3,facade('glass',{c:'#ccc',f:'#ece9df'}));for(let i=-3;i<4;i++)cube(g,i*4.75,2.9,29.6,.9,5.8,.9,'#e6e0cf');cube(g,0,6.3,29.8,27,1,2,'#eee9da');cube(g,0,11.6,29.2,5,4,.4,'#cfc7b2');for(const x of[-10,10])for(const y of[9.4,13])cube(g,x,y,29.1,4,1.4,.3,facade('band',{c:'#e2dccb'}));steps(g,0,30.6,20,9);for(const q of[-1,1]){cube(g,q*11.6,1,33,2.6,2,3,'#c9c2ae');cube(g,q*11.6,2.7,33,1.6,1.6,1.6,'#8d8674');cyl(g,q*11.6,33,.6,.9,'#8d8674',3.5,.5,10)}},
'maison-de-litalie':(p,L)=>{const q=L[0],g=front(p,q);box(g,-4,.3,11,3,6,{c:'#dfbcab',t:'#ede2cf'},'win',{np:1,h:q.h+.4,co:'#e9dcc6'});gable(g,-4,.3,11,5,q.h+.4,2.8,TER,{c:'#dfbcab'},.7,0,{ax:'z',cop:'#ede2cf'});door(g,-4,2,2.2,4.4);box(g,8,1.4,14,3,1,{c:'#e6d6bd',m:'stone'},'arch',{h:3.8,par:'#e6d6bd',nk:1})},
'maison-de-lile-de-france':(p,L)=>{const q=L[0],b=obb(q),g=G2(p,...b.c,-b.a);for(let i=0;i<6;i++){const m=cube(g,(i-2.5)*b.w*.1,q.h+.7,0,3.2,.15,b.d*.24,flat('#1d2a40',{k:'pv',m:{roughness:.2,metalness:.4}}));m.rotation.x=.14}},
'maison-degypte':(p,L)=>{const q=L[0],P=q.o,m=facade('glass',{c:'#abb',f:'#c4cccd',g:'#6d8f9c',ds:1});let sx=0,sz=0,n=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>5.2)return;const pr2=P[(i-1+P.length)%P.length],t1=Math.atan2(a[1]-pr2[1],a[0]-pr2[0]),t2=Math.atan2(b[1]-a[1],b[0]-a[0]);const w=cube(p,(a[0]+b[0])/2,q.h/2+.7,(a[1]+b[1])/2,l+.2,q.h+1.4,.5,m,-t2);sx+=(a[0]+b[0])/2;sz+=(a[1]+b[1])/2;n++})}
};
