
const $=s=>document.querySelector(s),KEY='avvento-v2';
const T={notte:['Notte di neve','#232a52','#f6ecd9','#f6ecd9','#232a52','#f2b84b'],bosco:['Bosco','#1f4036','#f3ede0','#f3ede0','#1f4036','#e5604f'],rosa:['Rosa confetto','#f7d9e0','#6b2b45','#fff7f2','#6b2b45','#d94f7a'],ghiaccio:['Ghiaccio','#dcecf5','#1d3b5a','#ffffff','#1d3b5a','#3b8ed0'],cioccolato:['Cioccolato','#3b2420','#f5e6d3','#f5e6d3','#3b2420','#e0a458']};
const DECO=['❄️','🌸','🎄','⭐','🎁'];
/* griglia 6x6: [colonna, riga, larghezza, altezza] e giorno di ogni blocco */
const SL=[[1,1,2,2],[3,1,1,1],[4,1,2,1],[6,1,1,2],[3,2,1,1],[4,2,1,1],[5,2,1,1],[1,3,1,1],[2,3,1,1],[3,3,2,2],[5,3,1,1],[6,3,1,1],[1,4,1,2],[2,4,1,1],[5,4,2,1],[2,5,1,1],[3,5,1,1],[4,5,1,1],[5,5,1,1],[6,5,1,1],[1,6,2,1],[3,6,1,1],[4,6,1,1],[5,6,1,1],[6,6,1,1]];
const D=[24,7,8,10,16,2,20,13,5,25,1,19,18,11,15,3,22,9,6,14,21,4,23,12,17];
let S={name:'',theme:'notte',deco:['❄️'],photo:null,opened:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
const test=location.hash==='#prova',now=new Date(),yr=now.getMonth()===0?now.getFullYear()-1:now.getFullYear();
let sim=0,all=false;
const isOpen=n=>all||test||(sim?n<=sim:new Date()>=new Date(yr,11,n));
const isToday=n=>sim?n===sim:(now.getMonth()===11&&now.getDate()===n);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tt;function toast(t){const e=$('#ts');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)}

function apply(){const t=T[S.theme]||T.notte,r=document.documentElement.style;['bg','tx','card','ink','ac'].forEach((k,i)=>r.setProperty('--'+k,t[i+1]));
 const dc=$('#dc');dc.innerHTML='';if(!S.deco.length)return;
 for(let i=0;i<16;i++){const s=document.createElement('span');s.className='d';s.textContent=S.deco[i%S.deco.length];s.style.left=Math.random()*96+'%';s.style.fontSize=14+Math.random()*16+'px';
  if(calm)s.style.cssText+=';animation:none;top:'+Math.random()*90+'%';else{s.style.animationDuration=9+Math.random()*9+'s';s.style.animationDelay=-Math.random()*18+'s'}dc.append(s)}}

function grid(){const g=$('#g');g.innerHTML='';
 SL.forEach(([c,r,cs,rs],i)=>{const n=D[i],done=S.opened.includes(n),b=document.createElement('button');
  b.className='tile'+(S.photo?'':' np')+(isOpen(n)?'':' locked')+(isToday(n)?' today':'')+(n===25?' gift':'')+(done?' done':'');
  b.style.gridColumn=c+'/span '+cs;b.style.gridRow=r+'/span '+rs;
  if(S.photo){b.style.backgroundImage='url("'+S.photo+'")';b.style.backgroundSize=600/cs+'% '+600/rs+'%';b.style.backgroundPosition=(c-1)/(6-cs)*100+'% '+(r-1)/(6-rs)*100+'%'}
  b.innerHTML='<span class="n">'+(n===25?'🎁 ':'')+(done?'✓ ':'')+n+'</span>';
  b.setAttribute('aria-label','Casella '+n+(isOpen(n)?'':', ancora chiusa'));
  b.onclick=()=>{if(!isOpen(n)){b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);toast('Si apre il '+n+' dicembre')}
   else{b.classList.add('flip');setTimeout(()=>{b.classList.remove('flip');openBox(n)},calm?0:480)}};
  g.append(b)})}

function burst(em){if(calm||!em.length)return;for(let i=0;i<24;i++){const s=document.createElement('span');s.className='bp';s.textContent=em[i%em.length];s.style.left=Math.random()*95+'vw';document.body.append(s);
 s.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-'+(60+Math.random()*30)+'vh) rotate('+Math.random()*360+'deg)',opacity:0}],{duration:1800+Math.random()*1200,delay:Math.random()*400,easing:'ease-out'}).onfinish=()=>s.remove()}}

/* contenuti delle 25 caselle */
const IMG={noi:'immagini/noibat.png',sd:'immagini/snorlax-dorme.png',ss:'immagini/snorlax-sveglio.jpg',regalo:'immagini/regalo.jpg'};
const YT={3:'',14:''}; /* qui l'ID del video YouTube (la parte dopo v=) per farlo partire dal sito */
const yt=(n,q)=>YT[n]?'<iframe class="yt" src="https://www.youtube-nocookie.com/embed/'+YT[n]+'" allow="autoplay;encrypted-media" allowfullscreen></iframe>':'<a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'">Ascolta su YouTube</a>';
const Q1=[['Qual è il mio cibo preferito?','Polpette della nonna','Lasagne','Pizza margherita','Hamburger'],['Qual è il mio colore preferito?','Giallo e blu','Rosso e nero','Verde e viola','Rosa e bianco'],['Quale animale adotterei per primo?','Un pastore tedesco','Un gatto','Un coniglio','Un ragno'],['Qual è il mio Pokémon preferito?','Snorlax','Pikachu','Charizard','Eevee'],['Dove vorrei andare in vacanza con te?','Giappone','Islanda','New York','Maldive']];
const Q2=[['Chi di noi due si addormenta per primo durante un film?','Entrambi','Tu','Io','Nessuno dei due'],['Che cosa facciamo più spesso insieme in chiamata?','Giochiamo','Guardiamo serie','Chiacchieriamo e basta','Studiamo insieme'],['Che tipo di film scegliamo quasi sempre in chiamata?','Chill','Horror','Azione','Commedia romantica']];
const C=[0,
{k:'neve',e:'⛄',t:'Dicembre è iniziato e io sono già felice di passarlo con te.',b:['❄️','✨']},
{k:'choc',e:'🍫',t:'Il primo cioccolatino del calendario: scartalo e mangialo piano.'},
{k:'song',e:'🎵',t:'Una canzone per ricordare bene l’inverno e il freddo. Tu però sei la parte calda.',q:'Coez La tua canzone',b:['🎵']},
{k:'stars',e:'🌟',t:'Le stelle scappano, il mio cuore resta fermo da te. Prendile tutte: ti aspetto col sorriso.',n:5},
{k:'mis',e:'💌',t:'Manda un messaggio a una persona che ti fa sorridere, anche solo per dirle grazie.'},
{k:'ric',e:'🍪',t:'Domenica di biscotti: da fare insieme, anche a distanza.',r:{i:['300 g di farina','100 g di burro morbido','100 g di zucchero di canna','1 uovo','2 cucchiai di miele','2 cucchiaini di zenzero in polvere','1 cucchiaino di cannella','1 pizzico di sale'],s:['Mescola burro, zucchero e miele, poi aggiungi l’uovo.','Unisci farina, spezie e sale e impasta.','Lascia riposare in frigo 30 minuti.','Stendi, forma i biscotti e cuoci a 180° per 10 minuti.']}},
{k:'cou',e:'🎟️',h:'Coccole sul divano e tanti bacini',s:'Valido sempre, da riscattare quando vuoi',img:1,b:['💋','🤍']},
{k:'mis',e:'🎄',t:'Oggi si fa l’albero! Decoralo (o decora un angolino di casa) e mandami una foto.'},
{k:'phr',e:'💫',t:'Ci sono persone che non cancellano il buio: accendono una luce e restano lì con te.\nPer me quella luce sei tu, oggi e ogni giorno.'},
{k:'quiz',e:'🧠',t:'Quanto mi conosci? Cinque domande.',sushi:1,q:Q1},
{k:'full',e:'💞',t:'Con te anche il freddo di dicembre profuma di casa.',b:['❤️','💖']},
{k:'snap',e:'🍫',t:'Cioccolato al latte, per un momento tutto tuo: spezzalo e mangialo piano, con calma.'},
{k:'rid',e:'🧩',t:'Più ne togli, più diventa grande. Cos’è?',a:'Un buco'},
{k:'song',e:'🎶',t:'Premi play, chiudi gli occhi e lasciati portare: questa è per te.\nper casarti un po’ :3',q:'Tha Supreme Oh 9od Nayt',b:['🎶','❤️']},
{k:'cou',e:'🎬',h:'Film a scelta tua',s:'Lo scegli tu e io non protesto. Lo guardiamo insieme in chiamata, lo stesso giorno.'},
{k:'noi',e:'🎄',t:'Qualcuno vola sopra l’albero di Natale, solo per te.'},
{k:'quiz',e:'🧠',t:'Secondo quiz: solo tre domande, su di noi.',q:Q2},
{k:'mis',e:'📸',t:'Una foto ogni ora per 24 ore, da mandare su WhatsApp. Chi dimentica più foto perde e deve fare quello che vuole l’altro.'},
{k:'phr',e:'🎬',t:'Stasera tocca a Love Actually. Il film lo dice meglio di me: «Love actually is all around».'},
{k:'ric',e:'☕',t:'Cioccolata calda densa, da brindare in chiamata.',r:{i:['500 ml di latte','100 g di cioccolato fondente','1 cucchiaio di zucchero','1 cucchiaio raso di maizena','Panna montata (facoltativa)'],s:['Sciogli maizena e zucchero in poco latte freddo.','Scalda il resto del latte e aggiungi il cioccolato a pezzi.','Unisci la maizena e mescola a fuoco basso finché si addensa.','Versa nelle tazze, aggiungi la panna e brindate.']}},
{k:'phr',e:'🌅',t:'Oggi è il giorno più corto dell’anno. Da domani la luce torna, come ogni volta che sento la tua voce.'},
{k:'stars',e:'🌟',t:'Ultima sfida: nove stelle. Respira, sorridi e vai: io credo in te.',n:9},
{k:'sno',e:'😴',t:'Il dormiglione ha bisogno di un po’ di Natale.'},
{k:'let',e:'💌',t:'Amore,\nè la vigilia di Natale e ripenso a tutte le piccole cose che ci hanno portato fin qui: le chiamate che non finiscono mai, le risate nei momenti sbagliati, i giochi fatti insieme.\nNon mi serve un albero scintillante per sentire il Natale: mi basta sapere che ci sei tu.\nGrazie di esserci, ogni singolo giorno.\nDomani ti aspetta ancora una sorpresa.',b:['💌','❤️']},
{k:'fin',e:'🎄',t:'Il regalo più grande è arrivato.',b:['🎄','⭐','❤️','❄️']}];
function snd(f,d){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.setValueAtTime(f,a.currentTime);o.frequency.exponentialRampToValueAtTime(f/2,a.currentTime+d);o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.start();o.stop(a.currentTime+d)}catch(e){}}
function bub(t){const s=document.createElement('span');s.textContent=t;s.style.cssText='position:absolute;left:50%;top:0;font:800 1.2rem Nunito;pointer-events:none';$('#cbar').append(s);s.animate([{transform:'translate(-50%,0)',opacity:1},{transform:'translate(-50%,-50px)',opacity:0}],900).onfinish=()=>s.remove()}
const R={
neve:()=>{const P=['<circle cx="60" cy="115" r="30"/>','<circle cx="60" cy="72" r="22"/><circle cx="60" cy="68" r="2.5" fill="#333"/><circle cx="60" cy="80" r="2.5" fill="#333"/>','<circle cx="60" cy="40" r="16"/><circle cx="54" cy="37" r="2" fill="#333"/><circle cx="66" cy="37" r="2" fill="#333"/>','<path d="M43 28h34v-5H43zM50 23V6h20v17z" fill="#333" stroke="none"/>','<path d="M60 41l20 4-20 3z" fill="#e8743b" stroke="none"/>','<rect x="40" y="53" width="40" height="8" rx="3" fill="#d9433b" stroke="none"/>'],N=['Base','Pancia','Testa','Cappello','Naso','Sciarpa'];
 return ['<svg viewBox="0 0 120 150" width="170" fill="#fff" stroke="#8aa" stroke-width="2">'+P.map((p,i)=>'<g style="opacity:0;transition:opacity .4s" id="p'+i+'">'+p+'</g>').join('')+'</svg><p id="sg">Monta il pupazzo: tocca i pezzi!</p><div class="row">'+N.map((x,i)=>'<button class="chip" data-i="'+i+'">'+x+'</button>').join('')+'</div>',()=>{let k=0;document.querySelectorAll('.chip[data-i]').forEach(b=>b.onclick=()=>{$('#p'+b.dataset.i).style.opacity=1;b.disabled=true;if(++k===6){$('#sg').textContent='Ecco Fiocco, il tuo pupazzo! ⛄';burst(['❄️','⛄','✨'])}})}]},
choc:(n,c)=>{const sn=c.k==='snap';return ['<div id="cb" class="cb"><div id="bar">🍫</div><div id="wp">'+(sn?'Tocca':'Scarta')+'</div></div><p id="cg">'+(sn?'Tocca per spezzarlo!':'Tocca per scartarlo')+'</p>',()=>{let b=-1;const cb=$('#cb'),g=$('#cg');cb.onclick=()=>{if(b<0){b=0;$('#wp').style.cssText+='transform:translateY(-130%) rotate(-8deg);opacity:0';g.textContent=sn?'Ora spezzalo, tocca ancora!':'Ora mangialo: tocca ancora!';snd(180,.15);return}
 if(b>=4)return;b++;cb.style.setProperty('--b',b);bub(sn?'crack!':'nom nom');snd(sn?320:130,.1);if(b===4){g.textContent=sn?'Spezzato: ora è tutto tuo! 🍫':'Finito! Era buonissimo 🍫';if(sn)play('chime');burst(['🍫','✨'])}}}]},
song:(n,c)=>[yt(n,c.q),0],
stars:(n,c)=>['<div id="arena"></div><p id="gm">Tocca tutte le stelle!</p>',()=>{let left=c.n;for(let i=0;i<c.n;i++){const s=document.createElement('button');s.className='st';s.textContent='⭐';s.setAttribute('aria-label','Stella');s.style.left=Math.random()*82+'%';s.style.top=Math.random()*72+'%';s.onclick=()=>{s.remove();if(--left===0){$('#gm').textContent='Brava! Le hai prese tutte.';burst(['🎉','⭐'])}};$('#arena').append(s)}}],
mis:()=>['<div class="tag">Missione del giorno</div>',0],
ric:(n,c)=>['<h3>Ingredienti</h3><ul>'+c.r.i.map(x=>'<li>'+x+'</li>').join('')+'</ul><h3>Passaggi</h3><ol>'+c.r.s.map(x=>'<li>'+x+'</li>').join('')+'</ol>',0],
cou:(n,c)=>{const t='<div class="ct"><small>BUONO</small><b>'+c.h+'</b><span>'+c.s+'</span></div>';return ['<div class="cp">'+(c.img?'<img src="'+IMG.sd+'" alt="">'+t+'<img src="'+IMG.noi+'" alt="">':t)+'</div>',0]},
phr:()=>['',0],full:()=>['',0],let:()=>['',0],
quiz:(n,c)=>['<div id="qz"></div>',()=>{let i=0,sc=0;const qs=c.q;
 function show(){const q=qs[i],o=q.slice(1).map((t,j)=>[t,j===0]).sort(()=>Math.random()-.5);$('#qz').innerHTML='<small>Domanda '+(i+1)+' di '+qs.length+'</small><h3>'+q[0]+'</h3><div class="row" style="flex-direction:column">'+o.map((x,j)=>'<button class="chip" data-j="'+j+'">'+x[0]+'</button>').join('')+'</div>';
  document.querySelectorAll('#qz .chip').forEach(b=>b.onclick=()=>{const ok=o[b.dataset.j][1];document.querySelectorAll('#qz .chip').forEach(x=>{x.disabled=true;if(o[x.dataset.j][1])x.style.background='#9be29b'});if(ok)sc++;else b.style.background='#f4a3a3';setTimeout(()=>++i<qs.length?show():end(),900)})}
 function end(){const lose=c.sushi&&sc<3;$('#qz').innerHTML='<div class="big">'+(lose?'😢':'🎉')+'</div><h3>'+sc+' su '+qs.length+'</h3><p>'+qmsg(c,sc,qs.length)+'</p>';if(!lose)burst(['🎉','⭐'])}
 show()}],
rid:(n,c)=>['<button class="btn" id="ans">Mostra la risposta</button><p id="ra" hidden><b>'+c.a+'</b></p>',()=>{$('#ans').onclick=()=>{$('#ra').hidden=false}}],
noi:()=>['<div class="sc"><svg viewBox="0 0 200 180"><path d="M100 10l-45 55h25l-35 45h30l-40 50h130l-40-50h30l-35-45h25z" fill="#2f7a4d"/><rect x="92" y="155" width="16" height="20" fill="#6b4226"/><circle cx="100" cy="10" r="6" fill="#f2b84b"/><circle cx="80" cy="70" r="4" fill="#d9433b"/><circle cx="118" cy="105" r="4" fill="#f2b84b"/><circle cx="85" cy="128" r="4" fill="#d9433b"/></svg><img id="nb" src="'+IMG.noi+'" alt="Un pipistrello che vola"></div>',0],
sno:()=>['<div class="sn" id="sn"><img id="si" src="'+IMG.sd+'" alt="Snorlax che dorme"><div class="hat"></div></div><p id="sg">Zzz… tocca la pancia, ma piano.</p>',()=>{let on=0;const si=$('#si'),sn=$('#sn');sn.onclick=()=>{if(on)return;on=1;si.src=IMG.ss;sn.classList.add('aw');$('#sg').textContent='Aaaaah… che sbadiglio! 🥱';burst(['❄️','❄️','✨']);setTimeout(()=>{si.src=IMG.sd;sn.classList.remove('aw');$('#sg').textContent='Zzz… si è riaddormentato.';on=0},3200)}}],
fin:()=>['<div id="gf" class="gf">🎁</div><p id="gg">Tocca il regalo per scartarlo</p><div id="gp"></div>',()=>{const g=$('#gf');g.onclick=()=>{if(g.dataset.d)return;g.dataset.d=1;g.style.cssText+='transform:scale(1.8) rotate(12deg);opacity:0;transition:.8s';burst(['🎉','🎄','⭐','❤️']);setTimeout(()=>{g.hidden=true;$('#gg').textContent='Buon Natale! Questo è il mio regalo per te:';$('#gp').innerHTML='<img src="'+IMG.regalo+'" style="border-radius:16px;margin-top:8px" alt="Il regalo di Natale"><small>Illustrazione di Fairybei</small>'},800)}}]};

const AU={crinkle:'audio/crinkle.mp3',crunch1:'audio/crunch1.mp3',crunch2:'audio/crunch2.mp3',crunch3:'audio/crunch3.mp3',snap:'audio/snap.mp3',snap2:'audio/snap2.mp3',soft1:'audio/soft1.mp3',soft2:'audio/soft2.mp3',soft3:'audio/soft3.mp3',chime:'audio/chime.mp3'};
const SONG={3:['audio/la-tua-canzone.mp3','La tua canzone · Coez'],14:['audio/oh-9od.mp3','Oh 9od · Tha Supreme feat. Nayt']};
function play(k){try{const a=new Audio(AU[k]);a.play().catch(()=>{})}catch(e){}}
function qmsg(c,sc,n){if(c.sushi)return ['Hai perso! La prossima volta il sushi lo paghi tu 🍣','Hai perso! La prossima volta il sushi lo paghi tu 🍣','Hai perso! La prossima volta il sushi lo paghi tu 🍣','Tre su cinque: sushi graziato per un soffio! Ma una cosa la sai già a memoria: sono completamente tuo. ❤️','Quattro su cinque: mi conosci davvero bene, e ogni volta che mi capisci così mi innamoro un po’ di più. ❤️','Cinque su cinque! Mi leggi nel pensiero, come solo chi vive nel mio cuore sa fare. ❤️'][sc];return ['Zero su tre! Ci serve una chiamata molto più lunga per conoscerci meglio 😄','Una sola giusta: servirà una chiamata più lunga per recuperare! 😄','Quasi perfetta: ci manca ancora qualche segreto da scoprire.','Tre su tre! Siamo fatti per capirci: sei la mia persona preferita, in ogni chiamata e in ogni giorno. ❤️'][sc]}
function zt(){zone.querySelector('b').textContent=S.photo?'Vuoi cambiare foto?':'Lancia qui la tua foto';zone.querySelector('span').textContent=S.photo?'Lancia qui una nuova foto: prenderà il posto di quella di prima.':'Tocca per scegliere una foto: finirà nel canestro e comparirà sul calendario.'}
const PC=[{n:'base',w:110,h:110,sx:150,sy:205,tx:4,ty:276,z:1,v:'<circle cx="55" cy="55" r="52"/>'},{n:'torso',w:84,h:84,sx:150,sy:135,tx:122,ty:290,z:2,v:'<circle cx="42" cy="42" r="40"/><circle cx="42" cy="26" r="3" fill="#333"/><circle cx="42" cy="42" r="3" fill="#333"/><circle cx="42" cy="58" r="3" fill="#333"/>'},{n:'head',w:62,h:62,sx:150,sy:80,tx:214,ty:300,z:3,v:'<circle cx="31" cy="31" r="29"/><circle cx="22" cy="26" r="3" fill="#333"/><circle cx="40" cy="26" r="3" fill="#333"/>'},{n:'hat',w:64,h:44,sx:150,sy:38,tx:4,ty:392,z:6,v:'<rect x="2" y="32" width="60" height="9" rx="3" fill="#333" stroke="none"/><rect x="12" y="4" width="40" height="30" rx="3" fill="#333" stroke="none"/><rect x="12" y="24" width="40" height="6" fill="#d9433b" stroke="none"/>'},{n:'scarf',w:84,h:26,sx:150,sy:108,tx:84,ty:396,z:4,v:'<rect x="2" y="4" width="80" height="14" rx="6" fill="#d9433b" stroke="none"/><rect x="58" y="12" width="14" height="13" rx="3" fill="#d9433b" stroke="none"/>'},{n:'nose',w:44,h:16,sx:166,sy:84,tx:190,ty:400,z:5,v:'<path d="M2 3L42 8L2 13z" fill="#e8743b" stroke="none"/>'},{n:'arms',w:190,h:44,sx:150,sy:135,tx:4,ty:432,z:3,v:'<path d="M5 32L62 22M62 22L50 8M128 22L185 32M128 22L140 8" stroke="#6b4226" stroke-width="5" fill="none" stroke-linecap="round"/>'}];
R.neve=()=>['<div class="ss" id="ss"><svg class="gh" viewBox="0 0 300 260" width="300" height="260"><ellipse cx="150" cy="248" rx="140" ry="14" fill="#fff" opacity=".85"/><g fill="none" stroke="#8aa" stroke-width="2" stroke-dasharray="5 5" opacity=".6"><circle cx="150" cy="205" r="52"/><circle cx="150" cy="135" r="40"/><circle cx="150" cy="80" r="30"/></g></svg>'+PC.map((p,i)=>'<div class="pc" id="pc'+i+'" style="left:'+p.tx+'px;top:'+p.ty+'px;width:'+p.w+'px;height:'+p.h+'px"><svg viewBox="0 0 '+p.w+' '+p.h+'" fill="#fff" stroke="#8aa" stroke-width="2">'+p.v+'</svg></div>').join('')+'</div><p id="sg">Trascina i pezzi sul pupazzo e costruiscilo!</p>',()=>{const st=$('#ss');let k=0,zi=100;PC.forEach((p,i)=>{const e=$('#pc'+i);e.onpointerdown=ev=>{if(e.dataset.d)return;ev.preventDefault();e.setPointerCapture(ev.pointerId);const r=st.getBoundingClientRect(),ox=ev.clientX-r.left-e.offsetLeft,oy=ev.clientY-r.top-e.offsetTop;e.style.zIndex=++zi;
 e.onpointermove=m=>{e.style.left=m.clientX-r.left-ox+'px';e.style.top=m.clientY-r.top-oy+'px'};
 e.onpointerup=()=>{e.onpointermove=e.onpointerup=null;const cx=e.offsetLeft+p.w/2,cy=e.offsetTop+p.h/2;if(Math.hypot(cx-p.sx,cy-p.sy)<44){e.style.left=p.sx-p.w/2+'px';e.style.top=p.sy-p.h/2+'px';e.dataset.d=1;e.style.zIndex=p.z;e.style.cursor='default';if(++k===PC.length){$('#sg').textContent='Ecco Fiocco, il tuo pupazzo è pronto! ⛄';burst(['❄️','⛄','✨'])}}}}})}];
R.choc=(n,c)=>{const sn=c.k==='snap';return ['<div class="cbar'+(sn?' milk':'')+'" id="cbar"><div class="sqs">'+'<div class="sq"></div>'.repeat(6)+'</div>'+(sn?'':'<div class="foil" id="foil">✨ tocca per scartare ✨</div>')+'</div><p id="cg">'+(sn?'Tocca la tavoletta per spezzarla':'Tocca la carta per scartare il cioccolatino')+'</p>',()=>{let st=sn?0:-1,left=6;const bar=$('#cbar'),g=$('#cg');
 bar.onclick=e=>{if(st<0){st=1;$('#foil').classList.add('off');play('crinkle');g.textContent='Ora mangialo: tocca i quadratini!';return}
  if(st===0){st=1;bar.classList.add('split');play('snap2');g.textContent='Ora mangia i quadratini!';return}
  const q=e.target.closest('.sq');if(q&&!q.classList.contains('gone')){q.classList.add('gone');play((sn?'soft':'crunch')+(1+Math.random()*3|0));bub((sn?['mmm…','ahh…','dolce…']:['nom!','crunch!','mmm…'])[Math.random()*3|0]);if(--left===0){g.textContent=sn?'Spezzato e finito: tutto tuo! 🍫':'Finito! Era buonissimo 🍫';burst(['🍫','✨'])}}}}]};
R.snap=R.choc;
R.song=(n,c)=>['<div class="pl"><button class="play" id="pb" aria-label="Riproduci">▶</button><div class="pt">'+SONG[n][1]+'<div class="pg"><i id="pgi"></i></div></div></div><audio id="au" preload="none" src="'+SONG[n][0]+'"></audio><p id="pe" hidden>Non trovo il file audio: <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(c.q)+'">ascoltala su YouTube</a>.</p>',()=>{const a=$('#au'),b=$('#pb');b.onclick=()=>{a.paused?a.play():a.pause()};a.onplay=()=>b.textContent='⏸';a.onpause=()=>b.textContent='▶';a.ontimeupdate=()=>{$('#pgi').style.width=(a.currentTime/(a.duration||1)*100)+'%'};a.onerror=()=>{$('#pe').hidden=false}}];
R.stars=(n,c)=>['<div id="arena"></div><p id="gm">Tocca tutte le stelle… se ci riesci!</p>',()=>{const ar=$('#arena'),W=ar.clientWidth,H=ar.clientHeight,hard=c.n>5,sp=hard?230:150,fr=hard?100:65;let left=c.n,t0=performance.now(),raf;const L=[];
 for(let i=0;i<c.n;i++){const b=document.createElement('button');b.className='st';b.textContent='⭐';b.setAttribute('aria-label','Stella');ar.append(b);const o={b,x:Math.random()*(W-40),y:Math.random()*(H-40),dash:0};o.rv=()=>{const a=Math.random()*6.28,s=sp*(.6+Math.random()*.7);o.vx=Math.cos(a)*s;o.vy=Math.sin(a)*s};o.rv();L.push(o);
  b.onpointerdown=e=>{e.preventDefault();b.remove();L.splice(L.indexOf(o),1);if(--left===0){cancelAnimationFrame(raf);$('#gm').textContent='Presa anche l’ultima! Ci hai messo '+Math.round((performance.now()-t0)/1000)+' secondi ⭐';burst(['🎉','⭐'])}}}
 ar.onpointermove=e=>{const r=ar.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;L.forEach(o=>{const dx=o.x+18-px,dy=o.y+18-py,d=Math.hypot(dx,dy)||1;if(d<fr){o.vx=dx/d*sp*1.6;o.vy=dy/d*sp*1.6}})};
 let last=performance.now();const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;L.forEach(o=>{if(t>o.dash){o.rv();o.dash=t+600+Math.random()*1200}o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<0||o.x>W-36){o.vx*=-1;o.x=Math.max(0,Math.min(W-36,o.x))}if(o.y<0||o.y>H-36){o.vy*=-1;o.y=Math.max(0,Math.min(H-36,o.y))}o.b.style.transform='translate('+o.x+'px,'+o.y+'px)'});raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);window._stop=()=>cancelAnimationFrame(raf)}];
R.noi=()=>{let sn='';for(let i=0;i<16;i++)sn+='<i class="fl" style="left:'+(Math.random()*96|0)+'%;font-size:'+(8+Math.random()*10|0)+'px;animation-duration:'+(4+Math.random()*5).toFixed(1)+'s;animation-delay:-'+(Math.random()*8).toFixed(1)+'s">❄</i>';
 return ['<div class="sc">'+sn+'<svg viewBox="0 0 300 240"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9a63"/><stop offset="1" stop-color="#1d5a3a"/></linearGradient></defs><circle cx="248" cy="40" r="20" fill="#fff6d6" opacity=".9"/><ellipse cx="150" cy="230" rx="150" ry="16" fill="#f4f7ff"/><rect x="138" y="198" width="24" height="30" fill="#6b4226"/><g fill="url(#tg)"><path d="M150 24L100 92H200z"/><path d="M150 60L82 140H218z"/><path d="M150 104L62 198H238z"/></g><g fill="#fff"><path d="M126 62Q150 70 174 62L150 24z" opacity=".9"/><path d="M104 108Q150 118 196 108L150 60z" opacity=".9"/><path d="M86 160Q150 174 214 160L150 104z" opacity=".9"/></g><path d="M112 88Q150 100 188 88M92 134Q150 150 208 134M74 188Q150 206 226 188" stroke="#ffd35c" stroke-width="2.5" fill="none"/><path d="M150 4l5 13 14 1-11 9 4 13-12-8-12 8 4-13-11-9 14-1z" fill="#ffd35c" class="stl"/><g><circle class="lb a" cx="130" cy="82" r="4.5" fill="#d9433b"/><circle class="lb b" cx="172" cy="84" r="4.5" fill="#4da3ff"/><circle class="lb b" cx="118" cy="128" r="4.5" fill="#ffd35c"/><circle class="lb a" cx="150" cy="120" r="4.5" fill="#d9433b"/><circle class="lb a" cx="184" cy="132" r="4.5" fill="#ffd35c"/><circle class="lb b" cx="100" cy="176" r="4.5" fill="#d9433b"/><circle class="lb a" cx="150" cy="170" r="4.5" fill="#4da3ff"/><circle class="lb b" cx="198" cy="178" r="4.5" fill="#ffd35c"/></g></svg><div id="nb"><img src="'+IMG.noi+'" alt="Un pipistrello che vola"></div></div>',0]};
function openBox(n){if(!test&&!S.opened.includes(n)){S.opened.push(n);save();grid()}
 const c=C[n],r=R[c.k](n,c);$('#m .card').classList.toggle('fs',c.k==='full'||c.k==='fin'||c.k==='let');
 $('#mb').innerHTML='<div class="big">'+(c.e||'')+'</div><h2>'+n+' dicembre</h2>'+(c.t?(c.k==='let'?c.t.split('\n').map((x,i)=>'<p class="ln" style="animation-delay:'+(i*1.2+.3)+'s">'+x+'</p>').join(''):'<p>'+c.t+'</p>'):'')+r[0];
 $('#m').hidden=false;$('#mc').focus();if(r[1])r[1]();burst(c.b||['✨'])}
const shut=()=>{$('#m').hidden=true;document.querySelectorAll('audio').forEach(a=>a.pause());if(window._stop)window._stop()};
$('#mc').onclick=shut;$('#m').onclick=e=>{if(e.target.id==='m')shut()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){shut();cancel()}});

/* foto: il tiro a canestro */
const zone=$('#zone'),inp=$('#f');
inp.onchange=()=>{if(inp.files[0])shoot(inp.files[0]);inp.value=''};
zone.ondragover=e=>e.preventDefault();zone.ondrop=e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f)shoot(f)};
function shoot(f){const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=900;const s=Math.min(img.width,img.height);
 c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,900,900);const url=c.toDataURL('image/jpeg',.82);
 fly(url,()=>{S.photo=url;if(!save())toast('Non riesco a salvare la foto su questo dispositivo: la vedi finché non chiudi la pagina');zt();grid();burst(['🏀','⭐'])})};
 img.onerror=()=>toast('Questa foto non si apre, prova con un’altra');img.src=URL.createObjectURL(f)}
function fly(url,done){const z=zone.getBoundingClientRect(),h=$('#hoop').getBoundingClientRect(),b=document.createElement('img');b.src=url;b.className='ball';
 const x0=z.left+z.width*.12,y0=z.bottom-30,dx=h.left+h.width/2-28-x0,dy=h.top+h.height*.3-y0;b.style.left=x0+'px';b.style.top=y0+'px';document.body.append(b);
 b.animate([{transform:'translate(0,0) scale(1)'},{transform:'translate('+dx*.55+'px,'+(dy-150)+'px) scale(.8)',offset:.55},{transform:'translate('+dx+'px,'+dy+'px) scale(.5)'}],{duration:calm?200:1100,easing:'ease-in-out'}).onfinish=()=>{b.remove();const n=$('#net');n.classList.add('sw');setTimeout(()=>{n.classList.remove('sw');done()},450)}}

/* personalizzazione */
let prev=null;
function panel(){const th=$('#th'),dk=$('#dk');th.innerHTML=dk.innerHTML='';
 for(const k in T){const b=document.createElement('button');b.className='chip';b.setAttribute('aria-pressed',S.theme===k);b.innerHTML='<i style="background:linear-gradient(135deg,'+T[k][1]+' 50%,'+T[k][5]+' 50%)"></i>'+T[k][0];b.onclick=()=>{S.theme=k;apply();panel()};th.append(b)}
 DECO.forEach(d=>{const b=document.createElement('button');b.className='chip';b.textContent=d;b.setAttribute('aria-label','Decorazione '+d);b.setAttribute('aria-pressed',S.deco.includes(d));
  b.onclick=()=>{S.deco=S.deco.includes(d)?S.deco.filter(x=>x!==d):S.deco.concat(d);apply();panel()};dk.append(b)})}
function cancel(){if(!$('#p').hidden){if(prev){S.theme=prev.theme;S.deco=prev.deco;apply()}$('#p').hidden=true}}
$('#op').onclick=()=>{prev={theme:S.theme,deco:S.deco.slice()};panel();$('#p').hidden=false};
$('#an').onclick=cancel;
$('#sv').onclick=()=>{save();$('#p').hidden=true;prev=null;grid();scrollTo({top:0});toast('Calendario salvato ✓')};
$('#cf').onclick=()=>{cancel();zone.hidden=false;zone.scrollIntoView({behavior:calm?'auto':'smooth'})};

/* entrata: la porta */
const nm=$('#nm'),door=$('#door');nm.value=S.name||'';
function knock(){try{const a=new(window.AudioContext||window.webkitAudioContext)();[0,.2].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=110;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.4,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.13);o.start(a.currentTime+t);o.stop(a.currentTime+t+.15)})}catch(e){}}
function show(){$('#app').hidden=false;$('#hi').textContent='Ciao '+S.name+'!';
 const t0=new Date();t0.setHours(0,0,0,0);const dd=Math.round((new Date(yr,11,25)-t0)/864e5);
 $('#cd').textContent=dd>1?'Mancano '+dd+' giorni a Natale':dd===1?'Domani è Natale!':dd===0?'Oggi è Natale!':'Buon Natale!';
 $('#tb').hidden=!test;zt();grid()}
function enter(){const v=nm.value.trim();
 if(!v){door.classList.add('shake');setTimeout(()=>door.classList.remove('shake'),400);nm.focus();toast('Scrivi prima il tuo nome sulla targhetta');return}
 S.name=v;save();knock();door.classList.add('open');
 setTimeout(()=>{$('#in').classList.add('out');setTimeout(()=>{$('#in').hidden=true;show()},calm?0:700)},calm?0:1000)}
door.onclick=enter;door.onkeydown=e=>{if(e.key==='Enter'&&e.target===door)enter()};
nm.onclick=e=>e.stopPropagation();nm.onkeydown=e=>{if(e.key==='Enter')enter()};
if(location.hash==='#test')$('#tb2').hidden=false;
const sd=$('#sd');for(let i=1;i<=25;i++)sd.add(new Option(i+' dicembre',i));
$('#tb2').onclick=()=>{$('#tp').hidden=false};$('#tc').onclick=()=>{$('#tp').hidden=true};
sd.onchange=()=>{sim=+sd.value;grid()};$('#al').onchange=e=>{all=e.target.checked;grid()};
$('#rs').onclick=()=>{S.opened=[];save();grid();$('#tp').hidden=true;toast('Caselle azzerate')};
$('#rt').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
apply();
