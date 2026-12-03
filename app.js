const P={
 c1:{n:"Crème Plis · 1 tube",p:24.90},c2:{n:"Crème Plis · 2 tubes",p:34.90},c3:{n:"Crème Plis · 3 tubes",p:44.90},c4:{n:"Crème Plis · 4 tubes",p:54.90},c6:{n:"Crème Plis · 6 tubes",p:74.90},
 h1:{n:"Crème Plis Homme · 1 tube",p:24.90,i:"men"},
 savon:{n:"Pain lavant doux",p:14.90,i:"soap"},savonU:{n:"Pain lavant doux (offre)",p:9.90,i:"soap"},
 kit:{n:"Kit Routine Fraîcheur",p:49.90,i:"kit"},duo:{n:"Duo Elle & Lui",p:34.90,i:"flat"},
 extra:{n:"Tube en plus (offre unique)",p:16.90}
};
const fmt=v=>v.toFixed(2).replace('.',',')+' €';
const get=()=>JSON.parse(localStorage.getItem('plisea_cart')||'[]');
const prot=()=>localStorage.getItem('plisea_prot')==='1';
const save=c=>{localStorage.setItem('plisea_cart',JSON.stringify(c));render()};
function setProt(v){localStorage.setItem('plisea_prot',v?'1':'0');render()}
function add(id,sub,qty,quiet){const c=get();const k=id+(sub?'|s':'');const f=c.find(x=>x.k===k);if(f)f.q+=qty||1;else c.push({k,id,sub:!!sub,q:qty||1});save(c);if(!quiet){toast('Ajouté au panier ');openCart()}}
function price(i){return P[i.id].p*(i.sub?.85:1)}
function total(){return get().reduce((s,i)=>s+price(i)*i.q,0)}
function tubes(){return get().reduce((s,i)=>{const m=/^c(\d)$/.exec(i.id);return s+(m?+m[1]:['h1','extra'].includes(i.id)?1:i.id==='kit'?2:i.id==='duo'?2:0)*i.q},0)}
function freeShip(){return tubes()>=2||total()>=30}
function setQ(k,d){const c=get();const f=c.find(x=>x.k===k);f.q+=d;save(c.filter(x=>x.q>0))}
function rm(k){save(get().filter(x=>x.k!==k))}
function line(i){const p=P[i.id];return `<div class="it"><div class="th"><img src="img/${p.i||"tube"}.webp" alt=""></div><div class="in"><b>${p.n}</b>${i.sub?'<br><small style="color:var(--p)">Abonnement mensuel −15 %</small>':''}<br>${fmt(price(i))}<br><span class="qty"><button onclick="setQ('${i.k}',-1)">−</button><b>${i.q}</b><button onclick="setQ('${i.k}',1)">+</button></span> <button class="rm" onclick="rm('${i.k}')">Retirer</button></div><b>${fmt(price(i)*i.q)}</b></div>`}
function shipHTML(){const t=total();if(!t)return 'Livraison offerte dès 2 tubes <div class="tr"><i style="width:0%"></i></div>';return freeShip()?'Livraison offerte débloquée !<div class="tr"><i style="width:100%"></i></div>':`Ajoute <b>1 tube</b> pour la livraison offerte <div class="tr"><i style="width:${Math.min(100,t/30*100)}%"></i></div>`}
function render(){const c=get();const n=c.reduce((s,i)=>s+i.q,0);document.querySelectorAll('.count').forEach(e=>{e.textContent=n;e.style.display=n?'flex':'none'});
 const pr=prot()&&c.length?3.9:0;document.querySelectorAll('#protD,#protP').forEach(x=>x.checked=prot());
 const it=document.getElementById('dItems');if(it){it.innerHTML=c.length?c.map(line).join(''):'<div class="empty">Ton panier est vide <br><br><a class="btn" href="boutique.html">Voir la boutique</a></div>';document.getElementById('dShip').innerHTML=shipHTML();document.getElementById('dTot').textContent=fmt(total()+pr)}
 const cp=document.getElementById('cartPage');if(cp){cp.innerHTML=c.length?c.map(line).join(''):'<div class="empty">Ton panier est vide </div>';const t=total();const sh=!t||freeShip()?0:4.90;document.getElementById('cpShip').innerHTML=shipHTML();document.getElementById('cpSub').textContent=fmt(t+pr);document.getElementById('cpS').textContent=sh?fmt(sh):'Offerte';document.getElementById('cpTot').textContent=fmt(t+sh+pr)}}
function openCart(){document.getElementById('drawer').classList.add('on');document.getElementById('dim').classList.add('on')}
function closeCart(){document.getElementById('drawer').classList.remove('on');document.getElementById('dim').classList.remove('on')}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}
function checkout(){if(!get().length){toast('Ton panier est vide');return}closeCart();document.getElementById('co').classList.add('on')}
function finish(){document.getElementById('co').classList.remove('on');document.getElementById('done').classList.add('on')}
function menu(o){document.getElementById('menu').classList.toggle('on',o)}
let sel='c3',mode='one',ups=false,variant='elle';
function pick(id){sel=id;document.querySelectorAll('.bbo').forEach(p=>p.classList.toggle('on',p.dataset.id===id));upd()}
function setMode(m){mode=m;document.querySelectorAll('.mode button[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));upd()}
function setVar(v){variant=v;document.querySelectorAll('.mode button[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));const b=document.querySelectorAll('.thumbs button');if(b.length)thumb(v==='homme'?1:0,b[v==='homme'?1:0])}
function upd(){const p=P[sel].p*(mode==='sub'?.85:1)+(ups?P.savonU.p:0);document.querySelectorAll('.liveP').forEach(e=>e.textContent=fmt(p))}
function buyMain(){if(variant==='homme'&&sel==='c1'){add('h1',mode==='sub')}else{add(sel,mode==='sub')}if(ups)add('savonU',false,1,true)}
function thumb(i,b){document.querySelectorAll('.thumbs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('.gv').forEach((g,j)=>g.style.display=j===i?'block':'none')}
/* quiz */
const QA=[];
function qa(i,j){QA[i]=j;const steps=document.querySelectorAll('.qstep[data-i]');const n=steps.length;document.getElementById('qb').style.width=((i+1)/n*100)+'%';steps[i].classList.remove('on');if(i+1<n){steps[i+1].classList.add('on')}else{res()}}
function res(){const zones=QA[2]||0,men=QA[3]===1;const pack=zones===0?'c2':zones===1?'c3':'c6';const nb={c2:2,c3:3,c6:6}[pack];const zl=['sous la poitrine','au niveau du pli du ventre','entre les cuisses','aux aisselles et à l\'aine'][QA[0]||0];
 document.getElementById('qt').textContent=men?'Ta routine : Crème Plis Homme':'Ta routine : Crème Plis + pain lavant';
 document.getElementById('qd').textContent=`Pour plus de confort ${zl}, on te conseille ${nb} tubes (environ ${zones===0?'2 mois':zones===1?'2 à 3 mois':'3 mois'} de routine)${men?', en version sans parfum':''}, à appliquer le matin après la douche.`;
 document.getElementById('qp').textContent=`Pack ${nb} tubes · ${fmt(P[pack].p)}`;document.getElementById('qu').textContent='Livraison offerte · Garantie 365 jours';
 document.getElementById('qbtn').onclick=()=>{add(pack);if(!men)add('savonU',false,1,true)};document.getElementById('qres').classList.add('on');document.getElementById('qb').style.width='100%'}
document.addEventListener('DOMContentLoaded',()=>{render();
 if(new URLSearchParams(location.search).get('v')==='homme')setVar('homme');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in');else io.observe(e)});
 const cd=document.querySelectorAll('.cdn');if(cd.length){const tick=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);let s=Math.floor((m-n)/1000);const h=String(Math.floor(s/3600)).padStart(2,'0'),mi=String(Math.floor(s%3600/60)).padStart(2,'0'),se=String(s%60).padStart(2,'0');cd.forEach(e=>e.innerHTML=`<b>${h}</b>:<b>${mi}</b>:<b>${se}</b>`)};tick();setInterval(tick,1000)}
 const st=document.getElementById('sticky'),anchor=document.getElementById('addMain');if(st&&anchor){new IntersectionObserver(([e])=>st.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(anchor)}
 document.querySelectorAll('form.nl').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p style="font-weight:800">Merci ! C\'est noté </p>'});
});
