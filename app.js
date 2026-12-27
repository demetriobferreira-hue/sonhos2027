import {initializeApp,getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,
 initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,setDoc,updateDoc,deleteDoc,getDoc,writeBatch} from './firebase.js';
import {firebaseConfig} from './config.js';

const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const ic=(d)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I={cad:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',mural:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9h.01',metas:'M12 3l2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.500 6.600 19.500l1.200-6L3.400 9.300l6-.7z',habitos:'M5 12l5 5L20 7',ano:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',ck:'M5 12l5 5L20 7',x:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',mais:'M12 5v14M5 12h14',ant:'M15 5l-7 7 7 7',pro:'M9 5l7 7-7 7',foto:'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',carreira:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',financas:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9c-1-1.500-6-1.500-6 .8s6 1.700 6 4.200-5 2.500-6 .8M12 6.500v11',saude:'M3 12h4l3-7 4 14 3-7h4',amor:'M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.500C20 15 12 20 12 20z',sonho:'M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z'};
const N={ele:'Ele',ela:'Ela',nos:'Nossas'};
/* os nomes vêm do banco (quadro/nomes): o código é público */
const TABS=[['mural','Mural'],['metas','Metas'],['habitos','Hábitos'],['ano','O ano']];
const AR=[['carreira','Carreira e estudos','sol','Concluir um curso até novembro'],['financas','Finanças e liberdade','menta','Juntar um valor na reserva'],['saude','Saúde e bem-estar','pessego','Uma meta de energia e saúde'],['amor','Amor, família e lazer','rosa','Uma meta de conexão e alegria'],['sonho','Sonho pessoal ou hobby','lilas','Um desejo só seu para realizar']];
const PH={habito:{carreira:'Estudar 30 min por dia',financas:'Guardar um valor todo dia 05',saude:'Um movimento por semana',amor:'Um ritual semanal sem telas',sonho:'Um tempo reservado na semana'},passo:'Algo simples, para esta semana',recompensa:'Como comemorar? Um jantar, um passeio...'};
const ST=['Para começar','Andando','Conquistada'];
const TR=[['Janeiro a março','Plantar sementes e criar ritmo','menta'],['Abril a junho','Crescer com consistência','sol'],['Julho a setembro','Acelerar e ajustar a rota','pessego'],['Outubro a dezembro','Colher frutos e celebrar','lilas']];
const MES='Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro'.split(' ');
const SE=[['confiante','Confiante','Confiante'],['leve','Leve','Leve'],['orgulho','Orgulhoso','Orgulhosa'],['energia','Energizado','Energizada'],['prospera','Próspero','Próspera'],['paz','Em paz','Em paz']];
const sc=(b,x)=>`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="200" fill="var(--${b})"/>${x}</svg>`;
const ART={
casa:sc('menta','<circle cx="238" cy="48" r="24" fill="var(--astro)"/><path d="M0 150Q90 118 180 145T300 138V200H0Z" fill="light-dark(#9fd6bf,#1b3a31)"/><rect x="92" y="88" width="104" height="74" fill="light-dark(#fffaf6,#e9cfd6)"/><path d="M80 92 144 42 208 92Z" fill="#c9705a"/><rect x="132" y="116" width="26" height="46" rx="13" fill="#b32d62"/><rect x="104" y="104" width="18" height="20" rx="3" fill="#ffe08a"/><rect x="168" y="104" width="18" height="20" rx="3" fill="#ffe08a"/><circle cx="234" cy="116" r="24" fill="#5fae90"/><path d="M234 118v46" stroke="#7a4a3a" stroke-width="6"/>'),
europa:sc('pessego','<circle cx="70" cy="58" r="28" fill="var(--astro)"/><path d="M0 128Q80 104 150 122T300 108V200H0Z" fill="light-dark(#e9a8a0,#472a26)"/><path d="M150 104a38 38 0 0 1 76 0Z" fill="#c9705a"/><path d="M182 56h12v14h-12z" fill="light-dark(#fffaf6,#e9cfd6)"/><path d="M188 44v14" stroke="#6b3550" stroke-width="3"/><rect x="154" y="104" width="68" height="62" fill="light-dark(#fffaf6,#e9cfd6)"/><path d="M166 166v-30a9 9 0 0 1 18 0v30M194 166v-30a9 9 0 0 1 18 0v30" fill="#d9a5a0"/><rect x="92" y="78" width="26" height="90" fill="light-dark(#fff0e4,#d9b9b4)"/><path d="M88 80l17-26 17 26Z" fill="#b5594a"/><path d="M0 168h300v32H0z" fill="light-dark(#a9cfe0,#2b4654)"/><path d="M30 182h40M120 188h52M214 180h44" stroke="light-dark(#fff,#5b8296)" stroke-width="3" stroke-linecap="round"/>'),
familia:sc('lilas','<path d="M236 28a24 24 0 1 0 22 34 20 20 0 0 1-22-34z" fill="var(--astro)"/><path d="M52 40l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1zM176 24l2 5 5 1-4 4 1 5-4-3-5 3 1-5-3-4 5-1z" fill="var(--astro)"/><path d="M0 160h300v40H0z" fill="light-dark(#cbbcf0,#2f2547)"/><path d="M84 104h120a60 48 0 0 1-120 0z" fill="#b32d62"/><path d="M84 104a60 56 0 0 1 60-56v56z" fill="#e58aa9"/><path d="M204 104l22-26h12" fill="none" stroke="#6b3550" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 146l-8 14M176 146l8 14" stroke="#6b3550" stroke-width="5"/><circle cx="104" cy="168" r="13" fill="#6b3550"/><circle cx="184" cy="168" r="13" fill="#6b3550"/><circle cx="104" cy="168" r="5" fill="#fff"/><circle cx="184" cy="168" r="5" fill="#fff"/>'),
carro:sc('sol','<path d="M0 118Q70 84 150 112T300 96V200H0Z" fill="light-dark(#f3c987,#3d3018)"/><path d="M0 154h300v46H0z" fill="light-dark(#8a6f80,#1c1017)"/><path d="M20 180h40M100 180h40M180 180h40M260 180h30" stroke="#ffe9b0" stroke-width="4"/><path d="M64 150v-24q0-10 12-12l28-4 24-26q5-6 14-6h40q10 0 16 8l18 24 18 5q10 3 10 13v22z" fill="#c23f70"/><path d="M118 108l18-20q3-3 8-3h12v23zM164 85h18q6 0 9 5l13 18h-40z" fill="light-dark(#dff1f7,#9fc0cc)"/><circle cx="98" cy="152" r="18" fill="#4a2337"/><circle cx="208" cy="152" r="18" fill="#4a2337"/><circle cx="98" cy="152" r="7" fill="#fff"/><circle cx="208" cy="152" r="7" fill="#fff"/>'),
estrela:sc('rosa','<path d="M0 150Q80 110 160 140T300 125V200H0Z" fill="var(--m1)"/><path d="M150 40l14 32 35 4-26 23 7 35-30-18-30 18 7-35-26-23 35-4z" fill="var(--astro)"/><circle cx="58" cy="56" r="5" fill="var(--astro)"/><circle cx="246" cy="44" r="6" fill="var(--astro)"/><circle cx="232" cy="100" r="4" fill="var(--astro)"/>')};
/* três espaços: 'nos' (dividido), 'eu' (só da conta que entrou, coleções com p-) e 'outro' (fechado) */
const PES=['quadro','sonhos','metas','habitos','marcas','marcos','meses'],COLS=[...PES,'recados',...PES.map(c=>'p-'+c)];
let sp='nos',email='';const K=c=>(sp==='eu'?'p-':'')+c,ref=p=>p.startsWith('p-')?`casal2027/${email}/${p.slice(2)}`:BASE+p;
const C={},known=new Set(),ld={},pend={},fly={},tm={};COLS.forEach(c=>C[c]={});
let db=null,ready=false,eu='ele',sem=0,tab='mural',stale=false,down=false,aberto=null,last='',lastT='';
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const outro=()=>eu==="ele"?"ela":"ele",perfil=()=>C["p-quadro"].perfil;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const lista=c=>Object.entries(C[K(c)]).map(([id,d])=>({id,...d})).sort((a,b)=>(a.ordem||0)-(b.ordem||0)||(a.id<b.id?-1:1));
let primeiro='',editando=false;let tt;const toast=(s,b,fn)=>{const t=$('#toast'),k=t.querySelector('button');t.querySelector('span').textContent=s;k.hidden=!b;k.textContent=b||'';k.onclick=()=>{t.classList.remove('on');fn&&fn()};t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),b?7000:3500)};
/* salvar: um documento por vez, só o que mudou */
const split=p=>[p.slice(0,p.indexOf('/')),p.slice(p.indexOf('/')+1)];
const put=(p,d,wait=0)=>{const[c,i]=split(p);C[c][i]={...C[c][i],...d};pend[p]={...pend[p],...d};clearTimeout(tm[p]);tm[p]=setTimeout(()=>flush(p),wait)};
const flush=async(p,again)=>{if(fly[p]||!pend[p]||!db||!ready)return;clearTimeout(tm[p]);const d=pend[p],[c,i]=split(p);delete pend[p];fly[p]=d;let bad=null;
 try{if(known.has(p))await db.doc(p).update(d);else{await db.doc(p).set({...C[c][i]});known.add(p)}}catch(e){bad=e}
 delete fly[p];
 if(bad){if(!C[c][i])return;pend[p]={...d,...pend[p]};if(bad.code==='unavailable'&&!again)return setTimeout(()=>flush(p,1),900+Math.random()*900);
  toast(bad.code==='permission-denied'?'Não salvou: esta conta não tem acesso.':'Não salvou agora.','Tentar de novo',()=>flush(p))}
 else if(pend[p])flush(p)};
const del=(p,nome)=>{const[c,i]=split(p),old=C[c][i];clearTimeout(tm[p]);delete pend[p];delete C[c][i];render();db.doc(p).delete().then(()=>known.delete(p)).catch(()=>toast('Não consegui excluir agora.'));toast(nome+' excluído','Desfazer',async()=>{known.delete(p);put(p,old);render()})};
const fl=(p,k,v,ph,lab,extra='')=>{const t=`<textarea id="${p.replace(/\W/g,'-')}-${k}" rows="1" data-p="${p}" data-f="${k}" enterkeyhint="done" placeholder="${esc(ph)}" ${lab?'':`aria-label="${esc(extra||ph)}"`}>${esc(v)}</textarea>`;return lab?`<label class="fl"><span>${lab}</span>${t}</label>`:t};
const bt=(a,txt,cls='',x='')=>`<button type="button" id="b-${(a+'-'+x.replace(/aria-\w+="[^"]*"/g,'')).replace(/\W+/g,'-')}" data-a="${a}" class="${cls}" ${x}>${txt}</button>`;
const V={
mural(){const n=sp==='nos',q=C[K('quadro')].ano||{},me=C['p-quadro'].eu||{},g=eu==='ela'?2:1,S=K('sonhos')+'/';
 const rs=Object.entries(C.recados).map(([id,d])=>({id,...d})).sort((a,b)=>(b.em||0)-(a.em||0)).slice(0,6).reverse();
 const rasc=n&&!lista('sonhos').length&&store('semrasc')!=='1';
 return `${rasc?`<div class="cartao"><p>Quer começar com o rascunho de metas que já está pronto?</p><label class="lk">Trazer o rascunho<input type="file" id="imp" accept=".json,application/json"></label>${bt('semrasc','Agora não','lk')}</div>`:''}
 <div class="cab"><h2>${n?'Nossos sonhos':'Meus sonhos'}</h2><p class="sub">${n?'O que um escrever aqui aparece para o outro. É só tocar no texto.':`Este espaço é só seu. O que é dos dois fica em Nós dois.`}</p></div>
 <div class="sonhos">${lista('sonhos').map(s=>`<article class="sonho"><div class="f">${foto(s.foto)?`<img src="${foto(s.foto)}" alt="${esc(s.titulo)}">`:ART[s.arte]||ART.estrela}${s.feito?'<span class="ok">Realizado</span>':''}<label>${ic(I.foto)}Foto<input type="file" accept="image/*" id="ft-${s.id}" data-foto="${s.id}"></label></div><div class="t">${fl(S+s.id,'titulo',s.titulo,'Nome do sonho')}${fl(S+s.id,'passo',s.passo,'O que dá para fazer agora?','Próximo passo')}</div><div class="pe">${bt('feito',s.feito?'Desmarcar':n?'Realizamos':'Realizei','lk',`data-i="${s.id}"`)}${bt('delS',ic(I.x),'x',`data-i="${s.id}" aria-label="Excluir sonho"`)}</div></article>`).join('')}</div>
 <p style="margin-top:16px">${bt('addS','Adicionar um sonho','nova')}</p>
 ${n?`<div class="cab"><h2>Recadinhos</h2><p class="sub">Um incentivo para o outro encontrar quando abrir.</p></div>
 <div class="rec">${rs.map(r=>`<div class="${r.de===eu?'eu':''}"><p>${esc(r.texto)}<small>${esc(N[r.de]||'')}, ${new Date(r.em||0).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})}</small></p>${r.de===eu?bt('delR',ic(I.x),'x',`data-i="${r.id}" aria-label="Excluir recado"`):''}</div>`).join('')}</div>
 <form id="fr"><input type="text" id="recado" maxlength="400" aria-label="Recado" placeholder="Escreva para ${esc(N[outro()])}" autocomplete="off"><button class="pri">Enviar</button></form>`:''}
 <div class="cab"><h2>Visão e energia</h2></div>
 <div class="dois" style="margin:0"><section class="bl" style="background:var(--lilas)"><h3>${n?'Nossas':'Minhas'} 3 grandes conquistas do ano</h3>${[1,2,3].map(i=>fl(K('quadro')+'/ano','c'+i,q['c'+i],['A primeira que vem à cabeça','Outra que mudaria o ano','E mais uma'][i-1],i+'ª')).join('')}</section>
 ${n?'':`<section class="bl" style="background:var(--pessego)"><h3>Como quero me sentir em 2027</h3><div class="chips">${SE.map(s=>bt('sentir',s[g],'',`data-i="${s[0]}" aria-pressed="${!!me['s_'+s[0]]}"`)).join('')}</div>${fl('p-quadro/eu','deixar',me.deixar,'Um hábito, um medo, um peso...','O que vou deixar para trás')}</section>`}</div>`},
metas(){const nn=sp==='nos',ms=lista('metas').filter(m=>!nn||!m.dono||m.dono==='nos');
 return `<div class="cab"><h2>${nn?'Nossas metas':'Minhas metas'}</h2><p class="sub">Não precisa preencher tudo hoje. O que não souber, deixe em branco.</p></div>
 ${AR.map(([a,n,cor,ex])=>{const l=ms.filter(m=>m.area===a);return `<section class="area" style="background:var(--${cor})"><h3>${ic(I[a])}${n}</h3><div class="ms">${l.map(m=>{const p=K('metas')+'/'+m.id;return `<article class="meta s${m.status|0}">${fl(p,'meta',m.meta,ex,'','Meta')}${fl(p,'habito',m.habito,PH.habito[a],'Hábito da semana')}${fl(p,'passo',m.passo,PH.passo,'1º passo')}${fl(p,'recompensa',m.recompensa,PH.recompensa,'Recompensa')}<div class="pe">${bt('status',ST[m.status|0],'st',`data-i="${m.id}" aria-label="Situação: ${ST[m.status|0]}. Tocar para mudar"`)}${bt('delM',ic(I.x),'x',`data-i="${m.id}" aria-label="Excluir meta"`)}</div></article>`}).join('')}</div>${bt('addM',ic(I.mais)+(l.length?'Outra meta':`<span>Escrever uma meta <span class="ex">Ex.: ${ex.toLowerCase()}</span></span>`),'add',`data-i="${a}"`)}</section>`}).join('')}`},
habitos(){const h=new Date(),b=new Date(h.getFullYear(),h.getMonth(),h.getDate()-(h.getDay()+6)%7+sem*7),fim=new Date(b.getFullYear(),b.getMonth(),b.getDate()+6),k=ds(b),hj=sem===0?(h.getDay()+6)%7:-1,fm=d=>d.toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','');
 return `<div class="cab"><h2>Hábitos da semana</h2><p class="sub">Dois hábitos por vez já bastam. Quando virarem rotina, é hora de trocar por outros.</p></div>
 <div class="sem">${bt('sem',ic(I.ant),'x','data-i="-1" aria-label="Semana anterior"')}<b>${sem===0?'Esta semana<br>':''}${fm(b)} a ${fm(fim)}</b>${bt('sem',ic(I.pro),'x','data-i="1" aria-label="Próxima semana"')}</div>
 ${[sp==='nos'?['nos','Nós dois','rosa']:[eu,'Só meus',eu==='ele'?'menta':'lilas']].map(([d,n,cor])=>{const l=lista('habitos').filter(x=>sp==='eu'||!x.dono||x.dono==='nos');return `<section class="area" style="background:var(--${cor})"><h3>${n}</h3>${l.map(x=>{const m=C[K('marcas')][x.id+'_'+k]||{},q=[0,1,2,3,4,5,6].filter(i=>m['d'+i]).length;return `<div class="hab"><div class="l">${fl(K('habitos')+'/'+x.id,'texto',x.texto,'Qual hábito?')}${bt('delH',ic(I.x),'x',`data-i="${x.id}" aria-label="Excluir hábito"`)}</div><div class="dias">${'STQQSSD'.split('').map((c,i)=>bt('dia',`${c}<i>${ic(I.ck)}</i>`,i===hj?'h':'',`data-i="${x.id}" data-k="${k}" data-d="${i}" aria-pressed="${!!m['d'+i]}" aria-label="${['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'][i]}"`)).join('')}</div><p class="vz ${q>=x.vezes?'bom':''}">${q} de <select id="vz-${x.id}" data-vz="${x.id}" aria-label="Vezes por semana">${[1,2,3,4,5,6,7].map(n=>`<option ${n===(x.vezes||1)?'selected':''}>${n}</option>`).join('')}</select> ${q>=x.vezes?'Semana cumprida':'na semana'}</p></div>`}).join('')}${bt('addH',ic(I.mais)+'Adicionar hábito','add',`data-i="${d}"`)}</section>`}).join('')}`},
ano(){const h=new Date(),at=h.getFullYear()<2027?0:h.getFullYear()>2027?11:h.getMonth();if(aberto===null)aberto=new Set([at]);const nn=sp==='nos',Q=nn?['ele','ela']:['eu'],MM=C[K('meses')];
 return `<div class="cab"><h2>Missões do trimestre</h2><p class="sub">Duas ou três por vez. Marque quando vencer e comemore${nn?' a dois':''}.</p></div><div class="tri">${TR.map(([n,s,cor],i)=>`<section class="bl" style="background:var(--${cor})"><h3>${n}</h3><p class="sub">${s}</p>${lista('marcos').filter(m=>m.tri===i+1).map(m=>`<div class="mc ${m.feito?'f':''}">${bt('marco',`<i>${ic(I.ck)}</i>`,'c',`data-i="${m.id}" role="checkbox" aria-checked="${!!m.feito}" aria-label="Concluir missão"`)}${fl(K('marcos')+'/'+m.id,'texto',m.texto,'Qual é a missão?')}${bt('delT',ic(I.x),'x',`data-i="${m.id}" aria-label="Excluir missão"`)}</div>`).join('')}${bt('addT',ic(I.mais)+'Adicionar','add lk',`data-i="${i+1}"`)}</section>`).join('')}</div>
 <div class="cab"><h2>Mural de vitórias</h2><p class="sub">No último domingo do mês, 15 minutos: ${nn?'do que cada um se orgulha':'do que você se orgulha'}, por menor que pareça?</p></div>
 ${MES.map((n,i)=>{const mm=String(i+1).padStart(2,'0');const v=Q.map(w=>MM[mm+'-'+w]?.vitoria).filter(Boolean).join(' / ');return `<details data-m="${i}" ${aberto.has(i)?'open':''}><summary>${n}<span>${esc(v)}</span></summary><div class="dois">${Q.map(w=>{const p=`${K('meses')}/${mm}-${w}`,d=MM[mm+'-'+w]||{};return `<section class="bl" style="background:var(--${(w==='eu'?eu:w)==='ele'?'menta':'lilas'})"><h3>${w==='eu'?'Meu mês':esc(N[w])}</h3>${fl(p,'vitoria',d.vitoria,'Do que você se orgulha?','Vitória do mês')}${fl(p,'ajuste',d.ajuste,'O que mudar no próximo?','Aprendizado')}<label class="fl"><span>Energia: <b>${d.energia??'sem nota'}</b></span><input type="range" min="0" max="10" id="en-${mm}-${w}" data-en="${p}" value="${d.energia??5}"></label></section>`}).join('')}</div></details>`}).join('')}`}};
const topo=()=>sp==='outro'||!perfil()?'':fl(K('quadro')+'/ano','mantra',(C[K('quadro')].ano||{}).mantra,sp==='nos'?'Escrevam aqui o mantra de vocês':'Escreva aqui o seu mantra','','Mantra do ano').replace(/id="[^"]*"/,'id="mantra"');
const dela=()=>{const o=outro(),n=C.quadro.nomes?.[o];return n?'O espaço de '+esc(n):o==='ela'?'O espaço dela':'O espaço dele'};
const fechado=()=>`<div class="fech">${ic(I.cad)}<h2>${dela()}</h2><p class="sub">Só ${outro()} vê e escreve aqui. O que for dos dois fica em Nós dois.</p>${bt('recadinho','Deixar um recadinho','pri')}</div>`;
const quemE=()=>{const o=C.quadro.nomes||{},m=perfil()||{};return `<form id="fperfil" class="fech"><h2>Quem está aqui?</h2><p class="sub">É só uma vez. Serve para separar o seu espaço do que é dos dois.</p><label for="pnome">Como quer ser chamado(a)</label><input type="text" id="pnome" maxlength="20" autocomplete="given-name" required value="${esc(m.quem&&o[m.quem]||primeiro)}"><div class="par"><button class="pri" value="ele">Sou ele</button><button class="pri" value="ela">Sou ela</button></div></form>`};
const cresce=()=>{if(CSS.supports('field-sizing','content'))return;document.querySelectorAll('textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'})};
const casca=()=>{$('header').className=tab==='mural'?'':'p';$('#nav').innerHTML=TABS.map(([k,n])=>`<a href="#${k}" ${k===tab?'aria-current="page"':''}>${ic(I[k])}${n}</a>`).join('');$('#quem').innerHTML=[['nos','Nós dois'],['eu',N[eu]],['outro',ic(I.cad)+N[outro()]]].map(([k,n])=>`<button type="button" id="q-${k}" data-a="espaco" data-i="${k}" aria-pressed="${sp===k}">${k==='outro'?ic(I.cad)+esc(N[outro()]):esc(n)}</button>`).join('');const v=!ready||!perfil()||editando;for(const k of['#nav','#quem'])$(k).hidden=v};
const texto=e=>e&&(e.tagName==='TEXTAREA'||e.type==='text');
const render=()=>{stale=false;const a=document.activeElement,id=a?.id,s=texto(a)?[a.selectionStart,a.selectionEnd]:0,rv=$('#recado')?.value;const t=topo(),h=!perfil()||editando?quemE():sp==='outro'?fechado():V[tab]();
 if(t!==lastT)$('#topo').innerHTML=lastT=t;if(h!==last){$('#m').innerHTML=last=h;if(rv&&$('#recado'))$('#recado').value=rv}
 cresce();if(id&&document.activeElement?.id!==id){const n=document.getElementById(id);if(n){n.focus({preventScroll:true});if(s&&texto(n))n.setSelectionRange(...s)}}};
/* mudança vinda do outro: não mexe no campo em que a pessoa está escrevendo */
const chegou=()=>{if(!ready)return;const a=document.activeElement;if(down||(texto(a)&&a.id)){stale=true;document.querySelectorAll('textarea[data-p]').forEach(t=>{if(t===a)return;const[c,i]=split(t.dataset.p),v=C[c][i]?.[t.dataset.f]??'';if(t.value!==v)t.value=v})}else render()};
const quieto=()=>setTimeout(()=>{if(stale&&!down&&!texto(document.activeElement))render()},300);
const novo=(c,d,campo)=>{c=K(c);const i=uid();put(c+'/'+i,{...d,ordem:Date.now()});render();document.getElementById(`${c}-${i}-${campo}`)?.focus()};
const A={espaco(i){sp=i;store('sp',i);casca();render()},recadinho(){sp='nos';store('sp',sp);tab='mural';history.replaceState(null,'','#mural');casca();render();const r=$('#recado');r.focus();r.scrollIntoView({block:'center'})},
 perfil(){editando=true;casca();render();scrollTo(0,0)},semrasc(){store('semrasc','1');render()},sem(i){sem+=+i;render()},
 sentir(i){const k='s_'+i;put('p-quadro/eu',{[k]:!(C['p-quadro'].eu||{})[k]});render()},
 feito(i){const v=!C[K('sonhos')][i].feito;put(K('sonhos')+'/'+i,{feito:v});render();if(v)toast(sp==='nos'?'Que orgulho de vocês dois!':'Que orgulho de você!')},
 addS(){novo('sonhos',{titulo:'',passo:'',arte:'estrela'},'titulo')},delS(i){del(K('sonhos')+'/'+i,'Sonho')},delR(i){del('recados/'+i,'Recado')},
 status(i){const m=C[K('metas')][i],v=((m.status|0)+1)%3;put(K('metas')+'/'+i,{status:v});render();if(v===2)toast(m.recompensa?'Conquistada! Hora da recompensa: '+m.recompensa:'Conquistada! Agora falta a recompensa.')},
 addM(i){novo('metas',{dono:sp==='nos'?'nos':eu,area:i,meta:'',habito:'',passo:'',recompensa:'',status:0},'meta')},delM(i){del(K('metas')+'/'+i,'Meta')},
 dia(i,e){const p=`${K('marcas')}/${i}_${e.dataset.k}`,k='d'+e.dataset.d;put(p,{[k]:!(C[K('marcas')][split(p)[1]]||{})[k]});render()},
 addH(i){novo('habitos',{dono:i,texto:'',vezes:3},'texto')},delH(i){del(K('habitos')+'/'+i,'Hábito')},
 marco(i){const v=!C[K('marcos')][i].feito;put(K('marcos')+'/'+i,{feito:v});render();if(v)toast('Missão vencida. Hora de comemorar!')},addT(i){novo('marcos',{tri:+i,texto:'',feito:false},'texto')},delT(i){del(K('marcos')+'/'+i,'Missão')}};
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.i,b)});
addEventListener('pointerdown',()=>{down=true},true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>setTimeout(()=>{down=false;quieto()},60),true);
addEventListener('input',e=>{const t=e.target;if(t.dataset.p){put(t.dataset.p,{[t.dataset.f]:t.value},700);cresce()}if(t.dataset.en){t.closest('label').querySelector('b').textContent=t.value}});
addEventListener('change',async e=>{const t=e.target;if(t.dataset.en){put(t.dataset.en,{energia:+t.value});render()}if(t.dataset.vz){put(K('habitos')+'/'+t.dataset.vz,{vezes:+t.value});render()}
 if(t.id==='imp'&&t.files[0])importa(t.files[0]);
 if(t.dataset.foto&&t.files[0]){const i=t.dataset.foto;toast('Preparando a foto...');try{const id=uid(),data=await reduz(t.files[0]);fotos[id]=data;const S=K('sonhos'),F=K('fotos'),antes=C[S][i].foto;await semEspera(setDoc(doc(fs,ref(F+'/'+id)),{data,em:Date.now()}));put(S+'/'+i,{foto:id});render();if(antes)deleteDoc(doc(fs,ref(F+'/'+antes))).catch(()=>{});toast('Foto no mural')}catch(x){toast('Não consegui usar essa foto. Tente outra, em JPG ou PNG.')}}});
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='TEXTAREA'&&!e.isComposing){e.preventDefault();e.target.blur()}});
addEventListener('focusout',e=>{const p=e.target.dataset?.p;if(p)flush(p);quieto()});
addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='fperfil'){const n=$('#pnome').value.trim(),q=e.submitter?.value||perfil()?.quem;if(!n||!q)return toast('Escolha: sou ele ou sou ela.');eu=q;N[q]=n;editando=false;put('p-quadro/perfil',{quem:q});put('quadro/nomes',{[q]:n});casca();render();arruma();return}
 const i=$('#recado'),v=i.value.trim();if(!v)return;i.value='';put('recados/'+uid(),{de:eu,texto:v,em:Date.now()});render()});
addEventListener('toggle',e=>{const m=e.target.dataset?.m;if(m!==undefined&&aberto){e.target.open?aberto.add(+m):aberto.delete(+m)}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)Object.keys(pend).forEach(p=>flush(p))});
const rota=(x)=>{const k=location.hash.slice(1);tab=V[k]?k:'mural';casca();if(ready){render();if(x)$('nav').getBoundingClientRect&&scrollTo(0,tab==='mural'?0:Math.max(0,$('#m').offsetTop-10))}};
addEventListener('hashchange',()=>rota(1));

/* fotos: ficam no banco, reduzidas, e são lidas uma vez por aparelho */
const fotos={},foto=id=>{if(!id)return'';if(fotos[id]===undefined){fotos[id]='';getDoc(doc(fs,ref(K('fotos')+'/'+id))).then(s=>{const d=s.exists()&&s.data().data;if(typeof d==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d)){fotos[id]=d;chegou()}}).catch(()=>{delete fotos[id]})}return fotos[id]};
const reduz=async f=>{const bm=await createImageBitmap(f,{imageOrientation:'from-image'}),c=document.createElement('canvas');for(let lado=1400,q=.84;lado>300;lado*=.8,q=Math.max(.6,q-.06)){const z=Math.min(1,lado/Math.max(bm.width,bm.height));c.width=bm.width*z;c.height=bm.height*z;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',q);if(u.length<680000)return u}throw new Error('grande')};
/* instalar */
let inst=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;$('#instalar').hidden=false});
$('#instalar').onclick=async()=>{if(!inst)return;inst.prompt();await inst.userChoice;inst=null;$('#instalar').hidden=true};
addEventListener('appinstalled',()=>{$('#instalar').hidden=true;toast('App instalado! Procure o ícone Sonhos 2027.')});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
/* dados: tudo dentro de casal2027, que as regras do Firestore liberam só para o casal */
const BASE='casal2027/quadro/';
const app=initializeApp(firebaseConfig),auth=getAuth(app);auth.languageCode='pt';
const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
const semEspera=p=>navigator.onLine?p:(p.catch(()=>{}),Promise.resolve());   /* sem internet o Firestore guarda e envia depois */
db={doc:p=>{const d=doc(fs,ref(p));return{set:v=>semEspera(setDoc(d,v)),update:v=>semEspera(updateDoc(d,v)),delete:()=>semEspera(deleteDoc(d))}}};
let subs=[];const solta=()=>{subs.forEach(u=>u());subs=[];ready=false;last=lastT='';for(const c of COLS){C[c]={};delete ld[c]}known.clear();$('#m').innerHTML='';$('#topo').innerHTML='';for(const k of['#nav','#quem','#topo','#pe'])$(k).hidden=true;editando=false;for(const k in fotos)delete fotos[k];N.ele='Ele';N.ela='Ela'};
const porta=(msg,o={})=>{solta();$('#aviso').textContent='';$('#porta').hidden=false;$('#pmsg').textContent=msg;$('#entrar').hidden=!o.entrar;$('#conf').hidden=!o.conf;$('#sair2').hidden=!o.sair};
const w=store('sp');if(w==='nos'||w==='eu')sp=w;
const abre=u=>{solta();email=u.email.toLowerCase();primeiro=(u.displayName||'').split(' ')[0];$('#porta').hidden=true;$('#aviso').textContent='Abrindo o quadro de vocês...';$('#conta').textContent=u.displayName||u.email;
 const lento=setTimeout(()=>{if(!ready)$('#aviso').textContent='Ainda não consegui carregar o quadro. Confira a internet; ele abre sozinho quando conectar.'},10000);
 const fim=e=>{clearTimeout(lento);if(e.code==='permission-denied')porta(`A conta ${u.email} não tem acesso a este quadro.`,{sair:true});else $('#aviso').textContent='O quadro perdeu a conexão. Feche e abra de novo.'};
 subs=COLS.map(c=>onSnapshot(collection(fs,ref(c)),{includeMetadataChanges:true},q=>{const n={};for(const k of[...known])if(k.startsWith(c+'/'))known.delete(k);q.docs.forEach(d=>{known.add(c+'/'+d.id);n[d.id]={...d.data()}});
  for(const src of[fly,pend])for(const p in src)if(p.startsWith(c+'/')){const i=split(p)[1];n[i]={...n[i],...src[p]}}
  C[c]=n;if(!q.metadata.fromCache||!navigator.onLine)ld[c]=1;
  if(c==='quadro'){const m=n.nomes||{};N.ele=m.ele||'Ele';N.ela=m.ela||'Ela';casca()}if(c==='p-quadro'&&n.perfil){eu=n.perfil.quem==='ela'?'ela':'ele';casca()}
  if(!ready&&COLS.every(k=>ld[k])){ready=true;clearTimeout(lento);$('#aviso').textContent='';$('#m').inert=false;for(const k of['#topo','#pe'])$(k).hidden=false;rota();arruma()}else chegou()},fim))};
/* o que era de uma pessoa só e estava no quadro dividido vai para o espaço dela */
const arruma=async()=>{if(!ready||!perfil())return;const b=writeBatch(fs);let n=0;const D=p=>doc(fs,ref(p)),vai=(de,para,d)=>{b.set(D(para),d);b.delete(D(de));n++};
 const an=C.quadro.ano||{},meu=C['p-quadro'].ano||{},velho=an.mantra_ela||(/floresço/.test(an.mantra||'')?an.mantra:'');
 if(velho&&eu==='ela'){if(!meu.mantra)b.set(D('p-quadro/ano'),{...meu,mantra:velho});b.update(D('quadro/ano'),{mantra:an.mantra===velho?'':an.mantra||'',mantra_ela:''});n++}
 else if(velho&&!an.mantra_ela){b.update(D('quadro/ano'),{mantra:'',mantra_ela:velho});n++}
 if(C.quadro[eu])vai('quadro/'+eu,'p-quadro/eu',{...C.quadro[eu],...C['p-quadro'].eu});
 for(const c of['metas','habitos'])for(const i in C[c])if(C[c][i].dono===eu){vai(`${c}/${i}`,`p-${c}/${i}`,C[c][i]);if(c==='habitos')for(const m in C.marcas)if(m.startsWith(i+'_'))vai('marcas/'+m,'p-marcas/'+m,C.marcas[m])}
 if(n)b.commit().catch(()=>{})};
/* primeira vez: traz o rascunho de um arquivo .json, que nunca fica no código */
const importa=async a=>{try{const d=JSON.parse(await a.text()),b=writeBatch(fs),pre=N[eu]+': ';for(const p in d){let[c,i]=split(p),v={...d[p]};if(!PES.includes(c)||!/^[\w-]+$/.test(i))throw 0;if(c==='quadro')continue;
  if(v.dono===eu)c='p-'+c;else if(v.dono===outro()){if(c==='habitos')continue;v.dono='nos'}
  if(c==='marcos'&&String(v.texto).startsWith(pre)){c='p-marcos';v.texto=v.texto.slice(pre.length);v.texto=v.texto[0].toUpperCase()+v.texto.slice(1)}
  b.set(doc(fs,ref(c+'/'+i)),v)}await b.commit();toast('Rascunho no quadro')}catch{toast('Esse arquivo não é o rascunho do quadro.')}};
const MSG={'auth/invalid-credential':'E-mail ou senha incorretos.','auth/email-already-in-use':'Esse e-mail já tem conta. Toque em Entrar.','auth/weak-password':'A senha precisa ter pelo menos 6 caracteres.','auth/invalid-email':'E-mail inválido.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos.','auth/network-request-failed':'Sem internet.'},erro=e=>toast(MSG[e?.code]||'Não deu para entrar agora.');
const prov=new GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});getRedirectResult(auth).catch(()=>{});
$('#google').onclick=()=>signInWithPopup(auth,prov).catch(e=>{if(/popup-blocked|operation-not-supported|cancelled-popup/.test(e?.code||''))signInWithRedirect(auth,prov);else if(!/popup-closed/.test(e?.code||''))erro(e)});
const cr=()=>[$('#l-email').value.trim(),$('#l-pass').value];
$('#fmail').addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();signInWithEmailAndPassword(auth,...cr()).catch(erro)});
$('#l-new').onclick=async()=>{const[m,p]=cr();if(!m||p.length<6)return toast('Digite o e-mail e uma senha de pelo menos 6 caracteres.');try{const c=await createUserWithEmailAndPassword(auth,m,p);await sendEmailVerification(c.user);toast('Conta criada. Confira seu e-mail.')}catch(e){erro(e)}};
$('#l-reset').onclick=()=>{const[m]=cr();if(!m)return toast('Digite seu e-mail primeiro.');sendPasswordResetEmail(auth,m).then(()=>toast('Enviamos um link para '+m)).catch(erro)};
$('#v-ok').onclick=async()=>{try{await auth.currentUser.reload();if(auth.currentUser.emailVerified){await auth.currentUser.getIdToken(true);abre(auth.currentUser)}else toast('Ainda não aparece como confirmado. Toque no link do e-mail.')}catch(e){erro(e)}};
$('#v-again').onclick=()=>sendEmailVerification(auth.currentUser).then(()=>toast('E-mail reenviado.')).catch(erro);
$('#sair').onclick=$('#sair2').onclick=async()=>{await Promise.all(Object.keys(pend).map(p=>flush(p)));signOut(auth)};
casca();
onAuthStateChanged(auth,u=>{if(!u)return porta('Entre para abrir o quadro de vocês.',{entrar:true});if(u.providerData.some(p=>p.providerId==='password')&&!u.emailVerified)return porta(`Falta confirmar o e-mail: abra o link que enviamos para ${u.email} e volte aqui.`,{conf:true,sair:true});abre(u)});
