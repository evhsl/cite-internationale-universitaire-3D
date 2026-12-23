/* ---------- Quartier autour de la maquette, estompé vers l'horizon ---------- */
const i16=s=>new Int16Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
function ringAlt(A){const h=i16(A.h),[a,b,c,d]=A.r,n=A.nx,m=A.nz;return(x,z)=>{const u=Math.max(0,Math.min(n-1.001,(x-a)/(b-a)*(n-1))),v=Math.max(0,Math.min(m-1.001,(z-c)/(d-c)*(m-1))),i=u|0,j=v|0,p=u-i,q=v-j,k=j*n+i;return((h[k]*(1-p)+h[k+1]*p)*(1-q)+(h[k+n]*(1-p)+h[k+n+1]*p)*q)/100}}
function around(A,map,alt,PL,small){
  const g=new T.Group(),[X0,X1,Z0,Z1]=PL,[a,b,c,d]=A.r;
  const fade=(m,extra)=>{m.transparent=true;m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vF;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\nvF=(modelMatrix*w).xz;}');
    q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vF;').replace('#include <map_fragment>','#include <map_fragment>\n'+(extra||'')+`{vec2 e=max(max(vec2(${X0}.,${Z0}.)-vF,vF-vec2(${X1}.,${Z1}.)),0.);diffuseColor.a*=1.-smoothstep(150.,455.,length(e));if(diffuseColor.a<.01)discard;}`)};return m};
  // Sol
  map.encoding=T.sRGBEncoding;map.anisotropy=8;
  const ax=(l,p,q,h,n)=>{const s=(h-l)/(n-1),r=[];for(let v=l;v<p-3;v+=s)r.push(v);const k=Math.round((q-p)/5);for(let i=0;i<=k;i++)r.push(p+(q-p)*i/k);const t=[];for(let v=h;v>q+3;v-=s)t.unshift(v);return r.concat(t)};
  const xs=ax(a,X0,X1,b,A.nx),zs=ax(c,Z0,Z1,d,A.nz),P=[],U=[],I=[],W=xs.length;
  for(const z of zs)for(const x of xs){P.push(x,alt(x,z),z);U.push((x-a)/(b-a),1-(z-c)/(d-c))}
  for(let j=0;j<zs.length-1;j++)for(let i=0;i<W-1;i++){const x=(xs[i]+xs[i+1])/2,z=(zs[j]+zs[j+1])/2;if(x>X0&&x<X1&&z>Z0&&z<Z1)continue;const k=j*W+i;I.push(k,k+W,k+1,k+1,k+W,k+W+1)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);G.computeVertexNormals();
  const gm=fade(new T.MeshStandardMaterial({map,roughness:1,envMapIntensity:.6}),'diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.18))*.86;'),e=new T.Mesh(G,gm);e.receiveShadow=true;e.renderOrder=-3;g.add(e);
  // Immeubles : volumes simples
  const wp=[],wn=[],rp=[],rn=[],pts=f=>{const o=[];for(let i=0;i<f.length;i+=2)o.push(new T.Vector2(f[i]/10,f[i+1]/10));return o};
  for(const[y0,y1,o,hs]of A.b){const lo=y0/10,hi=y1/10,C=pts(o),Hs=hs.map(pts);if(T.ShapeUtils.isClockWise(C))C.reverse();Hs.forEach(h=>{if(!T.ShapeUtils.isClockWise(h))h.reverse()});
    for(const L of[C,...Hs])for(let i=0;i<L.length;i++){const p=L[i],q=L[(i+1)%L.length],l=Math.hypot(q.x-p.x,q.y-p.y)||1,nx=(q.y-p.y)/l,nz=-(q.x-p.x)/l;wp.push(p.x,lo,p.y,p.x,hi,p.y,q.x,hi,q.y,p.x,lo,p.y,q.x,hi,q.y,q.x,lo,q.y);for(let k=0;k<6;k++)wn.push(nx,0,nz)}
    const al=C.concat(...Hs);for(const[i,j,k]of T.ShapeUtils.triangulateShape(C,Hs)){for(const v of[i,k,j]){rp.push(al[v].x,hi,al[v].y);rn.push(0,1,0)}}}
  const mk=(p,n,col)=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('normal',new T.Float32BufferAttribute(n,3));const m=new T.Mesh(q,fade(new T.MeshStandardMaterial({color:lin(col),roughness:.85,envMapIntensity:.8,side:T.DoubleSide})));m.receiveShadow=true;m.renderOrder=-2;g.add(m);return m.material};
  const rw=mk(wp,wn,'#d3cabb'),rr=mk(rp,rn,'#bdb5a6');
  // Arbres
  const t=i16(A.t),near=[],far=[];for(let i=0;i<t.length;i+=4){const x=t[i]/10,z=t[i+1]/10,D=Math.hypot(Math.max(X0-x,0,x-X1),Math.max(Z0-z,0,z-Z1));if(small&&i%8)continue;(D<110&&!small?near:far).push([x,z,t[i+2]/10,t[i+3]/10])}
  const col=['#5a7838','#66843d','#738f45','#51703a'].map(lin),o=new T.Object3D();
  for(const[L,k]of[[near,1],[far,0]]){const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,k),fade(new T.MeshStandardMaterial({roughness:.95,envMapIntensity:.5,flatShading:!!k})),L.length);L.forEach(([x,z,h,r],i)=>{o.position.set(x,alt(x,z)+h*.58,z);o.rotation.set(0,i*1.7,0);o.scale.set(r*1.08,h*.43,r*1.08);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col[i%4])});m.frustumCulled=false;m.renderOrder=-1;g.add(m)}
  const go=gm.clone();go.onBeforeCompile=gm.onBeforeCompile;go.side=T.DoubleSide;g.userData={ro:gm,go,rw,rr,so:fade(new T.MeshStandardMaterial({color:lin('#b9b4a8'),roughness:.9,side:T.DoubleSide}))};
  return g}

/* Ponts routiers : le tablier reprend le dessin du sol, posé à sa vraie hauteur */
function decks(A,PL,mats,sc){
  const D=A.p.map(([w,L])=>({w,L})),[X0,X1,Z0,Z1]=PL,[a,b,c,d]=A.r,hit=(x,z)=>{let y=null;for(const{w,L}of D)for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],dx=q[0]-p[0],dz=q[2]-p[2],l=dx*dx+dz*dz,t=((x-p[0])*dx+(z-p[2])*dz)/l;if(t<0||t>1)continue;if(Math.abs((x-p[0])*dz-(z-p[2])*dx)/Math.sqrt(l)<w/2){const v=p[1]+(q[1]-p[1])*t;if(y===null||v>y)y=v}}return y};
  const top={in:[[],[]],out:[[],[]]},sd={in:[],out:[]};
  const quad=(o,p,q,r,s)=>o.push(...p,...q,...r,...p,...r,...s);
  for(const{w,L}of D){const N=L.map((p,i)=>{const u=L[Math.max(0,i-1)],v=L[Math.min(L.length-1,i+1)],x=v[0]-u[0],z=v[2]-u[2],l=Math.hypot(x,z);return[-z/l,x/l]}),at=(i,o,h)=>[L[i][0]+N[i][0]*o,L[i][1]+h,L[i][2]+N[i][1]*o];
    const free={};for(const e of[-1,1]){let n=0;L.forEach((_,i)=>{const o=at(i,e*(w/2+1.6),0);n+=hit(o[0],o[2])===null});free[e]=n>L.length*.55}
    for(let i=1;i<L.length;i++){const mx=(L[i][0]+L[i-1][0])/2,mz=(L[i][2]+L[i-1][2])/2,k=mx>X0&&mx<X1&&mz>Z0&&mz<Z1?'in':'out',h=w/2,P=[at(i-1,-h,0),at(i-1,h,0),at(i,h,0),at(i,-h,0)];
      quad(top[k][0],...P);for(const j of[0,1,2,0,2,3]){const[x,,z]=P[j];top[k][1].push(...(k==='in'?[(x-X0)/(X1-X0),1-(z-Z0)/(Z1-Z0)]:[(x-a)/(b-a),1-(z-c)/(d-c)]))}
      const S=sd[k];quad(S,at(i-1,-h,-1),at(i,-h,-1),at(i,h,-1),at(i-1,h,-1));
      for(const e of[-1,1]){const par=free[e]?.9:0;const o=e*h,n=e*(h-.3);
        quad(S,at(i-1,o,-1),at(i,o,-1),at(i,o,par),at(i-1,o,par));if(par){quad(S,at(i-1,n,0),at(i,n,0),at(i,n,par),at(i-1,n,par));quad(S,at(i-1,n,par),at(i,n,par),at(i,o,par),at(i-1,o,par))}}}}
  const put=(p,uv,m,ord)=>{if(!p.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(p.length/3*2).fill(0),2));g.computeVertexNormals();if(uv){const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0)}const e=new T.Mesh(g,m);e.castShadow=!uv;e.receiveShadow=true;if(ord)e.renderOrder=ord;sc.add(e)};
  put(top.in[0],top.in[1],mats.gi);put(top.out[0],top.out[1],mats.go,-2);put(sd.in,null,mats.si);put(sd.out,null,mats.so,-2);return hit}
