const K=.35,CX=1820,CY=960,wx=x=>(x-CX)*K,wz=y=>(y-CY)*K,T=THREE;
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const byId={};H.forEach(h=>byId[h.s]=h);H.sort((a,b)=>a.a-b.a);
const st={year:2026,sel:null,night:false,era:0,q:'',more:false};
const ERAS=[['Tout',0,9999],['1925-1938',1925,1938],['1950-1969',1950,1969],['Depuis 2017',2017,2027]];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let G=null; // moteur 3D, absent si WebGL indisponible

/* ---------- Panneau ---------- */
$('eras').innerHTML=ERAS.map((e,i)=>`<button data-e="${i}" aria-pressed="${!i}">${e[0]}</button>`).join('');
const match=h=>{const e=ERAS[st.era];return h.a>=e[1]&&h.a<=e[2]&&(!st.q||plain(h.n+' '+h.l+' '+(h.ar||'')).includes(plain(st.q)))};
function list(){
  const v=H.filter(match);
  $('list').innerHTML=v.map(h=>`<button data-h="${h.s}" class="${h.a>st.year?'off':''}"><b>${h.a}</b><span>${esc(h.n)}</span></button>`).join('')||'<p style="padding:16px 22px;margin:0">Aucune maison ne correspond. Essayez un pays ou un nom d’architecte.</p>';
}
function card(){
  const h=st.sel;$('card').hidden=!h;$('list').hidden=!!h;$('tools').hidden=!!h;
  if(!h)return;
  $('card').innerHTML=`<button class="btn" data-back>Toutes les maisons</button><p class="yr">${h.a}</p><h2>${esc(h.n)}</h2><button class="btn more" aria-expanded="${st.more}" aria-controls="info"><span>${st.more?'Masquer l’histoire':'Lire son histoire'}</span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 5.500 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><div id="info" ${st.more?'':'hidden'}><p>${esc(h.t)}</p>
  <dl>${h.ar?`<dt>Architecte</dt><dd>${esc(h.ar)}</dd>`:''}${h.a2?`<dt>Extension</dt><dd>${h.a2}</dd>`:''}${h.lo?`<dt>Logements</dt><dd>${h.lo}</dd>`:''}<dt>Adresse</dt><dd>${esc(h.ad)}</dd></dl>
  <a href="https://www.ciup.fr/maisons/${h.s}/">Fiche officielle de la maison</a>${h.u?`<br><a href="${h.u}">Modèle détaillé, avec le patio</a>`:''}</div>
  <div class="nav"><button class="btn" data-step="-1">Précédente</button><button class="btn" data-step="1">Suivante</button></div>`;
  $('scroll').scrollTop=0;
}
function year(y){
  st.year=y;$('yr').value=y;$('yl').textContent=y;
  const n=H.filter(h=>h.a<=y).length;
  const ne=H.filter(h=>h.a===y||h.a2===y).map(h=>h.l.split(',')[0]);
  $('tl').textContent=y===2026?'Remonter le temps':'Le campus en '+y;
  $('yc').textContent=(y===2027?'prévision, ':'')+n+(n>1?' maisons':' maison')+(ne.length&&ne.length<4?' · '+ne.join(', '):'');
  list();G&&G.year();
}
function pick(h,fly=true){
  st.sel=h;card();if(h&&!(G&&G.walk.on))see(h);
  if(h&&h.a>st.year)year(h.a);
  G&&G.pick(h,fly);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.classList.contains('more')){st.more=!st.more;$('info').hidden=!st.more;b.setAttribute('aria-expanded',st.more);b.firstElementChild.textContent=st.more?'Masquer l’histoire':'Lire son histoire';return}
  if(d.h){stopTour();pick(byId[d.h])}
  else if(d.e!==undefined){st.era=+d.e;document.querySelectorAll('#eras button').forEach((x,i)=>x.setAttribute('aria-pressed',i===st.era));list()}
  else if('back' in d){stopTour();pick(null,false)}
  else if(d.step&&G&&G.walk.on){stopTour();pick(G.walk.next(+d.step))}
  else if(d.step){stopTour();const i=H.indexOf(st.sel);pick(H[(i+ +d.step+H.length)%H.length])}
});
$('q').addEventListener('input',e=>{st.q=e.target.value;list()});
$('yr').addEventListener('input',e=>{stopPlay();year(+e.target.value)});

let playT=0;const PI='M4 1 16 9 4 17Z',PA='M3 2H7V16H3ZM11 2H15V16H11Z';
function stopPlay(){clearInterval(playT);playT=0;$('pi').setAttribute('d',PI);$('play').setAttribute('aria-label','Voir le campus se construire')}
$('play').onclick=()=>{
  if(playT)return stopPlay();
  stopTour();pick(null,false);G&&G.home();
  let y=st.year>=2026?1925:st.year;year(y);$('pi').setAttribute('d',PA);$('play').setAttribute('aria-label','Pause');
  playT=setInterval(()=>{if(y>=2026)return stopPlay();y++;if(!H.some(h=>h.a===y||h.a2===y)&&y<2026)while(y<2026&&!H.some(h=>h.a===y||h.a2===y))y++;year(y)},900);
};
const TOUR=['fondation-emile-et-louise-deutsch-de-la-meurthe','maison-internationale','maison-du-japon','fondation-suisse','maison-du-bresil','fondation-avicenne','maison-des-etudiants-de-lasie-du-sud-est','college-neerlandais','pavillon-bourguiba'];
let tourT=0;
function stopTour(){clearTimeout(tourT);tourT=0;if(G)G.walk.auto=false;$('tour').textContent='Visite guidée'}
$('tour').onclick=()=>{
  if(tourT||G&&G.walk.auto)return stopTour();
  if(G&&G.walk.on){G.walk.auto=true;$('tour').textContent='Arrêter la visite';if(!G.walk.to)pick(G.walk.next(1));return}
  stopPlay();if(st.year<2026)year(2026);$('tour').textContent='Arrêter la visite';let i=0;
  const go=()=>{if(i>=TOUR.length){stopTour();pick(null,false);G&&G.home();return}pick(byId[TOUR[i++]]);tourT=setTimeout(go,9000)};go();
};
function night(v){st.night=v;document.documentElement.classList.toggle('night',v);$('sun').textContent=v?'Jour':'Nuit';G&&G.night()}
$('sun').onclick=()=>night(!st.night);
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const themeWatch=new MutationObserver(()=>night(dark()));themeWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});


/* Promenade */
$('walkb').onclick=()=>{if(!G)return;stopTour();stopPlay();if(G.walk.on){G.walk.exit();$('walkb').textContent='À pied';st.sel?G.pick(st.sel,true):G.home();return}
  if(st.year<2026)year(2026);const h=st.sel||byId['residence-andre-honnorat'];if(!st.sel){st.sel=h;card()}H.forEach(x=>x.el.classList.toggle('on',x===h));G.walk.enter(h);$('walkb').textContent='Vue du ciel';$('cv').focus({preventScroll:true});hint(false)};
function hint(v){$('hint').hidden=!v;$('help').setAttribute('aria-expanded',v)}
$('help').onclick=()=>hint($('hint').hidden);$('hint').onclick=()=>hint(false);
function frise(v){$('time').hidden=!v;$('tb').hidden=v;$('tb').setAttribute('aria-expanded',v);if(!v){stopPlay();$('tl').textContent=st.year===2026?'Remonter le temps':'Le campus en '+st.year}(v?$('yr'):$('tb')).focus({preventScroll:true})}
$('tb').onclick=()=>frise(true);$('tx').onclick=()=>frise(false);
