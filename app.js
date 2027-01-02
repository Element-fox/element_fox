// Lieder liegen in data/<kategorie>.js, eine Zeile je Lied:
// Titel|Interpret|Jahr, das im Spiel zählt|Werk|Deezer-Id|Jahr des Liedes, falls bekannt|Art des Werks|Bekanntheit (1 = sehr bekannt, 3 = weniger bekannt)
'use strict';
(()=>{
const VER=document.currentScript.src.split('?')[1]||''; // hält Listen und Programm auf demselben Stand
const NAME='Foxbeat'; // Name der App. Steht auch in index.html und manifest.webmanifest.
const DECK={},LIST={};
window.SONGS=(g,rows)=>{LIST[g]=rows.trim().split('\n').map(r=>{const [t,a,y,f,id,sy,c,l]=r.split('|'),k=g+':'+id;DECK[k]={t,a,y:+y,f,id,sy:+sy||0,c,l:+l};return k})};
const CATS=['screen','anime','games','charts','deutsch'],COL={screen:'#ffd23f',anime:'#ff8f5a',games:'#b7a1ff',charts:'#7fd6e8',deutsch:'#8fd3c1'};
const SUBS=['film','serie','disney','musical']; // Unterkategorien von Film und Serie
// Stufen: welche Bekanntheit mitspielt. Jahrzehnte: 0 = alles bis 1969
const LEVELS={easy:[1],mid:[1,2],pro:[2,3]},DECS=[0,1970,1980,1990,2000,2010,2020],decOf=y=>DECS[Math.max(0,Math.min(6,Math.floor(y/10)-196))];
const inDec=y=>!S.decs.length||S.decs.includes(decOf(y));
const kinds=()=>S.cats.flatMap(c=>c==='screen'?S.subs:[c]);
const amount=()=>kinds().reduce((n,g)=>n+LEVELS[S.level].reduce((m,l)=>m+COUNTS[g][l-1].reduce((a,x,i)=>a+(!S.decs.length||S.decs.includes(DECS[i])?x:0),0),0),0);
const T={
de:{cats:{screen:'Film und Serie',anime:'Anime',games:'Games',charts:'Charts',deutsch:'Deutsch'},catnote:'mit Disney und Musicals',subs:{film:'Filme',serie:'Serien',disney:'Disney',musical:'Musicals'},
level:'Schwierigkeit',easy:'Easy',mid:'Fortgeschritten',pro:'Profi',easy2:'Nur die großen Hits.',mid2:'Hits und Lieder, die nicht jeder sofort erkennt.',pro2:'Ohne die ganz großen Hits, aber mit Liedern, die man kennen kann.',decs:'Jahrzehnte',decall:'Alle',dec0:'bis 1969',decs1:'er',about:'Rund {p} Lieder in dieser Auswahl.',rules:'Spielregeln',change:'Ändern',done:'Fertig',goaln:'{p}\u00a0Punkte',
solom:'Einzeln',teamm:'Teams',teamnote:'Jedes Team hat einen gemeinsamen Zeitstrahl. Tippe auf einen Namen, um das Team zu wechseln. Namen sind freiwillig.',team:'Team {p}',teams:['Rot','Blau','Grün','Gelb','Lila','Orange'],tmore:'Team dazu',tless:'Team weniger',teamturn:'Euer Team ist dran',teamline:'Euer Zeitstrahl',
report:'Lied melden',rep:{year:'Jahr ist falsch',unknown:'Zu unbekannt',other:'Falsches Lied oder schlechter Ton'},repq:'Was stimmt nicht?',repok:'Gemeldet: {p}.',undo:'Zurücknehmen',reps:'Gemeldete Lieder ({p})',repnote:'Diese Lieder kommen auf diesem Handy nicht mehr vor. Teile die Liste, damit sie für alle ausgebessert werden.',share:'Teilen',copy:'Kopieren',copied:'Kopiert',clear:'Liste leeren',clearq:'Wirklich leeren?',show:'Anzeigen',
kind:{film:'Film',disney:'Film',serie:'Serie',anime:'Anime',games:'Spiel',musical:'Musical'},
sub:'Hören, raten, einordnen',pick:'Kategorien',songs:'Lieder',who:'Wer spielt mit?',name:'Name',add:'Hinzufügen',del:'Entfernen',goal:'Punkte zum Sieg',start:'Spiel starten',
mode:'Modus',classic:'Klassisch',classic2:'Richtig einordnen bringt den Punkt.',origin:'Werk nennen',origin2:'Ihr müsst auch Film, Serie oder Spiel nennen, sonst gibt es keinen Punkt.',blitz:'Blitz',blitz2:'25 Sekunden pro Lied, dann ist die Runde verloren.',lives:'Drei Leben',lives2:'Jeder Fehler kostet ein Leben. Wer übrig bleibt, gewinnt.',exact:'Jahr schätzen',exact2:'Kein Zeitstrahl. Exakt gibt 3 Punkte, bis 2 Jahre daneben 2, bis 5 Jahre daneben 1.',bonus:'Bonuskarte',none:'Keine',swapb:'Swapkarte',stealb:'Karte stehlen',bonus0s:'ohne Bonuskarte',bonus0:'Gespielt wird ohne Bonuskarten.',bonus1:'Jeder startet mit einer Swapkarte und darf damit einen neuen Song nehmen. Wer auch den Interpreten nennt, bekommt eine weitere.',bonus2:'Jeder startet mit einer Stehlkarte. Hat ein anderer ein Lied eingeordnet, kannst du damit eine andere Stelle wählen. Liegt er falsch und du richtig, gehört das Lied dir. Wer auch den Interpreten nennt, bekommt eine weitere Karte.',
need:'Wähle mindestens eine Kategorie und einen Spieler.',few:'Zu wenige Lieder für diese Runde. Wähle mehr Kategorien oder Jahrzehnte.',dup:'Diesen Namen gibt es schon.',mute:'Auf dieser Seite ist kein Ton möglich. Spiele mit Musik unter element-fox.github.io/element_fox.',
turn:'{p} ist dran',place:'Gib {p} das Handy.',year:{film:'In welchem Jahr kam der Film heraus?',disney:'In welchem Jahr kam der Disney-Film heraus?',serie:'In welchem Jahr startete die Serie?',anime:'In welchem Jahr kam der Anime heraus?',games:'In welchem Jahr kam das Spiel heraus?',musical:'In welchem Jahr kam das Musical heraus?',song:'In welchem Jahr kam das Lied heraus?'},before:'Vor {p}',between:'Zwischen {p}',same:'Auch {p}',and:'und',after:'Nach {p}',songyear:'Das Lied selbst ist von {p}.',say:'Sag vor dem Auflösen laut, aus welchem Werk das Lied stammt und von wem es ist.',saywork:'Sag vor dem Auflösen laut, aus welchem Werk das Lied stammt.',sayartist:'Für die Bonuskarte: Sag vor dem Auflösen laut, von wem das Lied ist.',claimq:'Will jemand stehlen?',claim2:'{p} hat eingeordnet. Wer eine andere Stelle für richtig hält, setzt jetzt eine Stehlkarte ein.',claimme:'Die anderen dürfen jetzt stehlen.',claimwho:'Wer möchte stehlen?',claimat:'{p}, wohin gehört das Lied?',claimgo:'Hier stehlen',claimed:'Du hast deine Karte eingesetzt.',claimno:'Gleich wird aufgelöst.',stealok:'{p} hat die richtige Stelle gewählt.',stole:'{p} stiehlt das Lied.',cancel:'Abbrechen',blitzgo:'Die Zeit läuft, sobald du auf Abspielen tippst.',less:'Ein Jahr früher',more:'Ein Jahr später',yearlbl:'Jahr',load:'Lädt',play:'Abspielen',pause:'Pause',fail:'Dieses Lied lässt sich nicht laden. Prüfe die Internetverbindung.',skip:'Anderes Lied nehmen',swap:'Neuer Song mit Swapkarte',
ok:'Auflösen',yes:'Zeitspanne richtig!',no:'Leider falsch',keep:'{p} bekommt den Punkt.',lose:'Die Karte ist weg.',late:'Zu spät!',spot:'Exakt getroffen!',off1:'1 Jahr daneben',offn:'{p} Jahre daneben',gain0:'Das gibt keine Punkte.',gain1:'{p} bekommt 1 Punkt.',gain2:'{p} bekommt 2 Punkte.',gain3:'{p} bekommt 3 Punkte.',safe:'{p} behält alle Leben.',hurt:'{p} verliert ein Leben.',out:'{p} ist ausgeschieden.',life:'Leben',tipp:'Dein Tipp: {p}',solo:'Geschafft: {p}',loading:'Lieder werden geladen',loaderr:'Die Lieder lassen sich nicht laden. Prüfe die Internetverbindung.',askf:'{p} richtig genannt?',aska:'Interpret richtig genannt?',jy:'Ja',jn:'Nein',gotswap:'{p} bekommt eine Bonuskarte.',next:'Weiter',score:'Spielstand',swaps:'Bonuskarten',swap1:'Bonuskarte',from:'aus',
invite:'Mit QR-Code einladen',scan:'Scannt den Code mit der Handykamera. Jeder spielt dann auf dem eigenen Handy, die Musik kommt von diesem hier.',opening:'Einladung wird vorbereitet',neterr:'Die Einladung klappt gerade nicht. Prüfe die Internetverbindung und versuche es noch einmal.',online:'eigenes Handy',remote:'{p} ordnet auf dem eigenen Handy ein.',here2:'Auf diesem Handy einordnen',join:'Mitspielen',joinas:'Wie heißt du?',conn:'Verbindung wird aufgebaut',lost:'Keine Verbindung zum Spiel. Ich versuche es weiter.',lobby:'Du bist dabei. Gleich geht es los.',yourturn:'Du bist dran',yourline:'Dein Zeitstrahl',wait:'Warte, bis du dran bist.',win:'{p} gewinnt!',tie:'Gleichstand: {p}',empty:'Alle Lieder sind gespielt.',again:'Noch eine Runde',quit:'Spiel beenden',sure:'Wirklich beenden?',stay:'Weiterspielen'},
en:{cats:{screen:'Film and TV',anime:'Anime',games:'Games',charts:'Charts',deutsch:'German'},catnote:'with Disney and musicals',subs:{film:'Films',serie:'TV',disney:'Disney',musical:'Musicals'},
level:'Difficulty',easy:'Easy',mid:'Advanced',pro:'Pro',easy2:'Only the big hits.',mid2:'Hits plus songs that not everyone knows right away.',pro2:'Without the biggest hits, but still songs you may well know.',decs:'Decades',decall:'All',dec0:'up to 1969',decs1:'s',about:'About {p} songs in this selection.',rules:'Game rules',change:'Change',done:'Done',goaln:'{p}\u00a0points',
solom:'Solo',teamm:'Teams',teamnote:'Each team shares one timeline. Tap a name to switch teams. Names are optional.',team:'Team {p}',teams:['Red','Blue','Green','Yellow','Purple','Orange'],tmore:'Add a team',tless:'Remove a team',teamturn:'Your team is up',teamline:'Your team timeline',
report:'Report song',rep:{year:'Wrong year',unknown:'Too unknown',other:'Wrong song or bad sound'},repq:'What is wrong?',repok:'Reported: {p}.',undo:'Undo',reps:'Reported songs ({p})',repnote:'These songs no longer come up on this phone. Share the list so they can be fixed for everyone.',share:'Share',copy:'Copy',copied:'Copied',clear:'Clear list',clearq:'Really clear it?',show:'Show',
kind:{film:'Film',disney:'Film',serie:'Series',anime:'Anime',games:'Game',musical:'Musical'},
sub:'Listen, guess, place it',pick:'Categories',songs:'songs',who:'Who is playing?',name:'Name',add:'Add',del:'Remove',goal:'Points to win',start:'Start game',
mode:'Mode',classic:'Classic',classic2:'Placing the song correctly on your timeline scores the point.',origin:'Name the title',origin2:'You also have to name the film, series or game, or there is no point.',blitz:'Blitz',blitz2:'25 seconds per song, then the round is lost.',lives:'Three lives',lives2:'Every mistake costs a life. The last one standing wins.',exact:'Guess the year',exact2:'No timeline. Exact scores 3 points, up to 2 years off 2, up to 5 years off 1.',bonus:'Bonus card',none:'None',swapb:'Swap card',stealb:'Steal a card',bonus0s:'no bonus card',bonus0:'No bonus cards in this game.',bonus1:'Everyone starts with one swap card, which gets you a new song. Naming the artist too earns another.',bonus2:'Everyone starts with one steal card. Once another player has placed a song, use it to pick a different spot. If they are wrong and you are right, the song is yours. Naming the artist too earns another card.',
need:'Choose at least one category and one player.',few:'Not enough songs for this game. Choose more categories or decades.',dup:'That name is already taken.',mute:'This page cannot play sound. Play with music at element-fox.github.io/element_fox.',
turn:"{p}'s turn",place:'Hand {p} the phone.',year:{film:'What year did the film come out?',disney:'What year did the Disney film come out?',serie:'What year did the series start?',anime:'What year did the anime come out?',games:'What year did the game come out?',musical:'What year did the musical come out?',song:'What year did the song come out?'},before:'Before {p}',between:'Between {p}',same:'Also {p}',and:'and',after:'After {p}',songyear:'The song itself is from {p}.',say:'Before you reveal, say out loud where the song is from and who made it.',saywork:'Before you reveal, say out loud where the song is from.',sayartist:'For the bonus card: before you reveal, say out loud who made the song.',claimq:'Does anyone want to steal?',claim2:'{p} has placed the song. If you think it belongs somewhere else, use a steal card now.',claimme:'The others may steal now.',claimwho:'Who wants to steal?',claimat:'{p}, where does the song belong?',claimgo:'Steal here',claimed:'You have used your card.',claimno:'The answer is coming up.',stealok:'{p} picked the right spot.',stole:'{p} steals the song.',cancel:'Cancel',blitzgo:'The clock starts when you press play.',less:'One year earlier',more:'One year later',yearlbl:'Year',load:'Loading',play:'Play',pause:'Pause',fail:'This song cannot be loaded. Check your internet connection.',skip:'Use another song',swap:'New song with a swap card',
ok:'Reveal',yes:'Right time span!',no:'Not quite',keep:'{p} gets the point.',lose:'The card is gone.',late:'Too late!',spot:'Spot on!',off1:'1 year off',offn:'{p} years off',gain0:'No points for that.',gain1:'{p} gets 1 point.',gain2:'{p} gets 2 points.',gain3:'{p} gets 3 points.',safe:'{p} keeps all lives.',hurt:'{p} loses a life.',out:'{p} is out.',life:'Lives',tipp:'Your guess: {p}',solo:'Songs placed: {p}',loading:'Loading songs',loaderr:'The songs cannot be loaded. Check your internet connection.',askf:'Named the {p} correctly?',aska:'Named the artist correctly?',jy:'Yes',jn:'No',gotswap:'{p} gets a bonus card.',next:'Continue',score:'Score',swaps:'bonus cards',swap1:'bonus card',from:'from',
invite:'Invite with QR code',scan:'Scan the code with your phone camera. Everyone then plays on their own phone while the music comes from this one.',opening:'Preparing the invitation',neterr:'The invitation is not working right now. Check your internet connection and try again.',online:'own phone',remote:'{p} is placing the song on their own phone.',here2:'Place on this phone',join:'Join game',joinas:'What is your name?',conn:'Connecting',lost:'No connection to the game. Still trying.',lobby:'You are in. The game starts soon.',yourturn:'Your turn',yourline:'Your timeline',wait:'Wait for your turn.',win:'{p} wins!',tie:'Tie: {p}',empty:'All songs have been played.',again:'Play again',quit:'End game',sure:'Really end the game?',stay:'Keep playing'}};
const KEY='jahrgang4',app=document.getElementById('app');
const E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let S={lang:(navigator.language||'de').startsWith('de')?'de':'en',view:'home',cats:['screen','charts'],subs:[...SUBS],level:'easy',decs:[],teams:false,tn:2,players:[],people:null,more:false,goal:7,mode:'classic',bonus:'swap'};
const t=(k,p)=>E(T[S.lang][k]).replaceAll('{p}',E(p??''));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const disc=(label,cls='')=>`<svg class="disc ${cls}" viewBox="0 0 200 200" aria-hidden="true"><g><circle cx="100" cy="100" r="98" fill="#2b0713" stroke="#fff" stroke-opacity=".25"/>${[88,80,72,64].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#6b3040"/>`).join('')}<path d="M100 100 60 12A98 98 0 0 1 100 2ZM100 100l40 88a98 98 0 0 1-40 10Z" fill="#fff" opacity=".13"/><circle cx="100" cy="100" r="50" fill="#ffc4d8"/>${label===''?'':`<text x="100" y="${label==='?'?117:111}" text-anchor="middle" font-family="Bowlby One,Impact,sans-serif" font-size="${label==='?'?48:30}" fill="#2b0713">${label}</text>`}</g></svg>`;
// Eintrag im Zeitstrahl: Zahl = Startjahr, sonst Lied-Id
const get=e=>typeof e==='string'?DECK[e]:e;const year=e=>typeof e==='number'?e:get(e).y;
const pack=e=>{if(typeof e==='number')return e;const {t,a,y,f,sy,c}=DECK[e];return {t,a,y,f,sy,c}};
// Spielregeln je Modus
const MODES=['classic','origin','blitz','lives','exact'],LIMIT=25e3,LIVES=3,YMIN=1930,YMAX=new Date().getFullYear();
const goals=()=>S.mode==='exact'?[10,15,20]:[5,7,10],canSteal=()=>!['lives','exact'].includes(S.mode);
const bonus=()=>S.bonus==='steal'&&(!canSteal()||S.view!=='home'&&S.players.length<2)?'swap':S.bonus;
const won=p=>p.cards.filter(e=>typeof e!=='number').length;
const pts=p=>S.mode==='lives'?p.lives:S.mode==='exact'?p.score:won(p),full=()=>S.mode==='lives'?LIVES:S.goal;
const sayKey=c=>S.mode==='origin'&&c.f?bonus()==='none'?'saywork':'say':bonus()==='none'?'':'sayartist';
const fresh=p=>Object.assign(p,{cards:newCards(),swaps:bonus()==='none'?0:1,score:0,lives:LIVES});
const card=e=>{if(typeof e==='number')return `<div class="card"><span class="big">${e}</span></div>`;const c=get(e);return `<div class="card"><span class="big">${c.y}</span><span><b>${E(c.f||c.t)}</b><small>${E(c.f?c.t+', '+c.a:c.a)}</small></span></div>`};
const gap=(cs,i)=>{const a=cs[i-1],b=cs[i];if(a==null)return t('before',year(b));if(b==null)return t('after',year(a));return year(a)===year(b)?t('same',year(a)):t('between',year(a)+' '+T[S.lang].and+' '+year(b))};
// attr = Name des Datenfelds für die Auswahl, leer = nur ansehen
const line=(cs,sel,attr,taken={})=>{const g=i=>taken[i]!=null?`<div class="slot taken">${gap(cs,i)}<b>${E(taken[i])}</b></div>`:attr?`<button class="slot" ${attr}="${i}" aria-pressed="${sel===i}">${gap(cs,i)}</button>`:'';return `<div class="line">${g(0)}${cs.map((e,i)=>card(e)+g(i+1)).join('')}</div>`};
const ask=k=>E(T[S.lang].year[k||'song']);
const songInfo=c=>`<div class="song"><h2>${E(c.t)}</h2><p><b>${E(c.a)}</b>${c.f?`<br>${t('from')} ${E(c.f)}`:''}</p>${c.f&&c.sy&&c.sy!==c.y?`<p>${t('songyear',c.sy)}</p>`:''}</div>`;
const board=(L,mode)=>`<h2>${t(mode==='lives'?'life':'score')}</h2><ul class="score">${[...L].sort((a,b)=>b.pts-a.pts).map(p=>`<li><span>${E(p.name)}${p.crew?`<small class="crew">${E(p.crew)}</small>`:''}${p.swaps?` <small>(${E(p.swaps)} ${t(p.swaps===1?'swap1':'swaps')})</small>`:''}</span><b>${E(p.pts)} / ${E(p.max)}</b><i style="--w:${Math.min(100,100*Number(p.pts)/Number(p.max))||0}%"></i></li>`).join('')}</ul>`;
const rows=()=>S.players.map((p,i)=>({name:p.name,crew:S.people?crew(i).map(q=>q.name).join(', '):'',pts:pts(p),max:full(),swaps:p.swaps||0}));
// Jahr schätzen: Regler mit Knöpfen, id = Vorsilbe für Gastgeber oder Gast
const dial=(v,id)=>`<div class="dial"><output class="big" id="${id}out">${v}</output><div class="row"><button class="fit" id="${id}less" aria-label="${t('less')}">−</button><input type="range" id="${id}year" aria-label="${t('yearlbl')}" min="${YMIN}" max="${YMAX}" value="${v}"><button class="fit" id="${id}more" aria-label="${t('more')}">+</button></div></div>`;
const clock='<div id="time"><i></i></div>';
// Urteil, Farbe und Punktetext der Auflösung, r = {right,late,gain,off}
const verdict=(r,mode)=>r.late?t('late'):mode==='exact'?r.off===0?t('spot'):r.off===1?t('off1'):t('offn',r.off):t(r.right?'yes':'no');
const lang=()=>`<button class="ghost" id="lang" lang="${S.lang==='de'?'en':'de'}">${S.lang==='de'?'English':'Deutsch'}</button>`;
const cross='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2 2 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const top=(h,cls='')=>`<header class="${cls}"><div class="bar">${S.view==='home'?'<span></span>':`<button class="ghost x" id="quit" aria-label="${t('quit')}">${cross}</button>`}${lang()}</div>${S.ask?`<p><b>${t('sure')}</b></p><div class="row" style="margin-bottom:18px"><button id="really">${t('quit')}</button><button id="stay">${t('stay')}</button></div>`:''}${h}</header>`;
const me=()=>S.players[S.cur];
// Teams: Im Spiel sind S.players die Teams und S.people die Leute darin (tm = Nummer des Teams). Auf der Startseite sind S.players die Leute.
const folk=()=>S.people||S.players,person=tok=>folk().find(x=>x.tok===tok);
const unitOf=tok=>{const p=person(tok);return p&&(S.people?S.players[p.tm]:p)};
const crew=i=>folk().filter(p=>p.tm===i),teamName=i=>T[S.lang].team.replace('{p}',T[S.lang].teams[i]);
const smallest=()=>{let b=0;for(let i=1;i<S.tn;i++)if(crew(i).length<crew(b).length)b=i;return b};
const spread=()=>{for(const p of folk())if(!(p.tm<S.tn)){p.tm=null;p.tm=smallest()}};
const disband=()=>{if(S.people){S.players=S.people;S.people=null}};
const scores=()=>board(rows(),S.mode);
// Wiedergabe: loadClip, player und audio sind die einzige Stelle, die die Musikquelle kennt.
// Deezer: Ausschnitt per JSONP suchen. Die Adressen laufen ab, deshalb immer frisch laden.
let G=null;
const HOSTED=!window.claude,audio=new Audio();audio.loop=true;let clip={id:null,state:'load',url:''};
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\(.*?\)|\[.*?\]/g,'').replace(/[^\p{L}\p{N}]/gu,'');
const jsonp=path=>new Promise((ok,no)=>{const n='dz'+Math.random().toString(36).slice(2),s=document.createElement('script'),end=(f,v)=>{clearTimeout(w);s.remove();window[n]=()=>{};f(v)},w=setTimeout(()=>end(no),10000);window[n]=d=>end(ok,d);s.onerror=()=>end(no);s.src='https://api.deezer.com/'+path+(path.includes('?')?'&':'?')+'output=jsonp&callback='+n;document.head.append(s)});
const match=(c,list)=>{const rank=x=>/live|mix\b|karaoke|instrumental|unplugged|cover|re-?record/i.test(x.title.toLowerCase().replace(c.t.toLowerCase(),''))?1:0;const a=c.a.split(',').map(norm),n=norm(c.t)||c.t.toLowerCase();return (list||[]).filter(x=>x.preview&&!/karaoke|\blive\b.*\)|unplugged/i.test(x.title.toLowerCase().replace(c.t.toLowerCase(),''))&&a.some(k=>{const m=norm(x.artist.name);return m&&(m.includes(k)||k.includes(m))})&&(norm(x.title).startsWith(n)||n.startsWith(norm(x.title)||'\0'))).sort((x,y)=>rank(x)-rank(y))[0]};
// Erst die geprüfte Deezer-Id, sonst Suche nach Titel und Interpret, sonst das nächste Lied
const find=async c=>{const d=await jsonp('track/'+c.id);if(d?.preview)return d.preview;return match(c,(await jsonp('search?limit=25&q='+encodeURIComponent(c.t+' '+c.a.split(',')[0]))).data)?.preview};
const autoplay=()=>S.mode!=='blitz'||S.players.length<2||isOn(me())&&!S.local;
const loadClip=async()=>{let id=S.song;audio.pause();clip={id,state:'load'};
 for(let tries=0;tries<5;tries++){let url,net=false;
  try{url=await find(DECK[id])}catch{net=true}
  if(clip.id!==id||S.song!==id||S.view!=='place')return;
  if(url&&/^https:\/\//.test(url)){audio.src=url;clip.state='ready';paint();if(autoplay())audio.play().catch(()=>{});return}
  if(net||!S.deck.length)break;
  id=S.song=draw1();clip={id,state:'load'};save()}
 clip.state='fail';paint()};
const icon=on=>`<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path fill="currentColor" d="${on?'M7 5h7v24H7zM20 5h7v24h-7z':'M9 4l20 13L9 30z'}"/></svg>`;
const player=()=>`<div id="player">${clip.state==='fail'?`<p role="alert"><b>${t('fail')}</b></p><button class="wide" id="skip">${t('skip')}</button>`:`<button id="play" ${clip.state==='load'?'disabled':''}>${disc('',audio.paused?'':'spin')}<b>${clip.state==='load'?'':icon(!audio.paused)}<span>${t(clip.state==='load'?'load':audio.paused?'play':'pause')}</span></b></button>`}</div>`;
const canReveal=()=>clip.state==='ready'&&(S.mode==='exact'||S.slot!=null);
const paint=()=>{const p=document.getElementById('player');if(p)p.outerHTML=player();if(!S.deck?.length)document.getElementById('swap')?.remove();const qe=document.getElementById('q'),cc=DECK[S.song];if(qe&&S.view==='place'){qe.textContent=T[S.lang].year[cc.f?cc.c:'song'];const se=document.getElementById('say'),k=sayKey(cc);if(se)se.textContent=k?T[S.lang][k]:''}const r=document.getElementById('reveal');if(r)r.disabled=!canReveal();cast()};
// Uhr für den Blitzmodus, läuft ab dem ersten Ton
audio.addEventListener('playing',()=>{if(S.view==='place'&&S.mode==='blitz'&&!S.due&&clip.state==='ready'){S.due=Date.now()+LIMIT;save();cast()}});
setInterval(()=>{const due=G?G.due:S.view==='place'&&S.mode==='blitz'?S.due:0,b=document.querySelector('#time i');if(b)b.style.width=(due?Math.max(0,Math.min(100,(due-Date.now())/LIMIT*100)):100)+'%';if(!G&&due&&Date.now()>due)reveal(true)},200);
for(const e of['play','pause','ended'])audio.addEventListener(e,paint);
audio.addEventListener('error',()=>{if(audio.getAttribute('src')){clip.state='fail';paint()}});
const needClip=()=>{if(HOSTED&&S.view==='place'&&clip.id!==S.song)loadClip()};
// Gemeinsames Spiel: Dieses Handy (Gastgeber) hält den Spielstand und spielt die Musik.
// Gäste schicken nur Wünsche und bekommen eine Ansicht ohne Titel und Jahr des laufenden Liedes.
const conns=new Map(),PRE='jahrgang-',HOME='https://element-fox.github.io/element_fox/';let peer,net='',dead=0;
const isOn=p=>S.people?crew(S.players.indexOf(p)).some(q=>q.tok&&conns.has(q.tok)):!!p.tok&&conns.has(p.tok);
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no()};document.head.append(e)});
const libs=async()=>{if(!window.Peer)await script('vendor/peerjs.min.js');if(!window.qrcode)await script('vendor/qrcode.js')};
const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
const joinUrl=()=>(location.protocol.startsWith('http')?location.href.split('#')[0]:HOME)+'#j-'+S.room;
const invite=()=>{if(!S.room)return `<button class="wide" id="invite">${t('invite')}</button>`;
 if(net==='err')return `<p role="alert"><b>${t('neterr')}</b></p><button class="wide" id="invite">${t('invite')}</button>`;
 if(net!=='ok'||!window.qrcode)return `<p><b>${t('opening')}</b></p>`;
 const q=qrcode(0,'M');q.addData(joinUrl());q.make();return `<div id="qr">${q.createSvgTag({cellSize:4,margin:0,scalable:true})}<p>${t('scan')}</p><a href="${E(joinUrl())}" target="_blank" rel="noopener">${E(joinUrl().replace('https://',''))}</a></div>`};
const lobby=()=>{if(S.view==='home'){const e=document.getElementById('pname'),v=e?.value,f=document.activeElement===e;draw();const n=document.getElementById('pname');n.value=v||'';if(f)n.focus({preventScroll:true})}else draw()};
const newCards=()=>{const L=[];for(let y=S.decs.includes(0)?1955:1960;y<=YMAX;y++)if(S.decs.length?inDec(y):y<2020)L.push(y);const r=()=>L[Math.random()*L.length|0],d=L.length>20?5:2,a=r();let b;do b=r();while(Math.abs(a-b)<d);return [a,b].sort()};
const viewFor=(p,who=p)=>{const c=DECK[S.song],res=S.view==='result',m=S.view==='home'?null:me(),turn=m===p,mine=turn&&S.view==='place';
 return {k:'v',view:S.view,mode:S.mode,bonus:bonus(),cur:m?m.name:'',left:mine&&S.due?S.due-Date.now():null,
  team:!!S.people,you:{name:who.name,tm:S.teams&&S.view==='home'?teamName(who.tm):'',cards:p.cards.map(pack),n:p.swaps||0,use:mine&&canBonus(),turn},claim:S.view==='claim'?{cards:m.cards.map(pack),taken:taken(),can:thieves().includes(p),did:S.claims.some(x=>S.players[x.i]===p)}:null,
  ready:clip.state==='ready'&&!S.local,say:c&&m?sayKey(c):'',src:m&&c.f?c.c:'',
  song:res?{c:pack(S.song),right:S.right,late:S.late,off:S.off,thief:S.thief!=null?S.players[S.thief].name:null}:null,scores:S.view==='home'?[]:rows(),end:S.view==='end'?endText():null}};
const cast=()=>{for(const [tok,c] of conns){const p=unitOf(tok);try{c.send(p?viewFor(p,person(tok)):{k:'out'})}catch{}}};
const onGuest=c=>{let tok=null;
 c.on('data',d=>{if(!d||typeof d!=='object')return;
  if(d.k==='join'){if(typeof d.tok!=='string'||!/^[a-z0-9]{16}$/.test(d.tok))return;
   let p=person(d.tok);
   if(!p){let n=typeof d.name==='string'?d.name.trim().slice(0,20):'';if(!n||folk().length>=60)return c.send({k:'out'});
    const has=x=>folk().some(q=>q.name.toLowerCase()===x.toLowerCase());if(has(n)){let i=2;while(has(n+' '+i))i++;n+=' '+i}
    p=fresh({name:n,tok:d.tok});if(S.teams)p.tm=smallest();folk().push(p);S.msg=''}
   const old=conns.get(d.tok);tok=d.tok;conns.set(tok,c);if(old&&old!==c)old.close();return lobby()}
  if(d.k==='claim'){const i=S.players.indexOf(unitOf(tok));if(tok&&conns.get(tok)===c&&Number.isInteger(d.slot))claim(i,d.slot);return}
  if(!tok||conns.get(tok)!==c||S.view!=='place'||S.local||unitOf(tok)!==me()||clip.state!=='ready')return;
  if(d.k==='reveal'){if(S.mode==='exact'){if(Number.isInteger(d.year)&&d.year>=YMIN&&d.year<=YMAX){S.guess=d.year;reveal()}}
   else if(Number.isInteger(d.slot)&&d.slot>=0&&d.slot<=me().cards.length){S.slot=d.slot;reveal()}}
  else if(d.k==='swap')swap()});
 const off=()=>{if(tok&&conns.get(tok)===c){conns.delete(tok);lobby()}};c.on('close',off);c.on('error',off)};
const openRoom=async()=>{const run=++dead;S.room=S.room||rnd(8);net='';lobby();
 try{await libs()}catch{net='err';return lobby()}
 if(run!==dead)return;peer?.destroy();const p=peer=new Peer(PRE+S.room,window.PEER_OPTS);let tries=0;
 p.on('open',()=>{net='ok';tries=0;lobby()});p.on('connection',onGuest);
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed)setTimeout(()=>{if(p===peer&&!p.destroyed&&p.disconnected)p.reconnect()},2000)});
 p.on('error',e=>{if(p!==peer)return;if(e.type==='unavailable-id'&&net!=='ok'){if(tries++<1)setTimeout(()=>{if(p===peer)openRoom()},4000)}
  else if(net!=='ok'&&['network','server-error','socket-error','socket-closed','browser-incompatible'].includes(e.type)){net='err';lobby()}})};
// Bildschirm anlassen, damit Musik und Verbindung nicht abbrechen
let lock;const wake=async()=>{try{if(document.visibilityState==='visible'&&(!lock||lock.released))lock=await navigator.wakeLock?.request('screen')}catch{}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(lock)wake();if(peer?.disconnected&&!peer.destroyed)peer.reconnect();if(G&&!G.link?.open)connect()}});
// Gast

const connect=async()=>{const run=++G.run;clearTimeout(G.timer);const again=()=>{if(run===G.run){G.run++;G.lost=true;gdraw();G.timer=setTimeout(connect,3000)}};
 G.timer=setTimeout(again,12000);
 try{if(!window.Peer)await script('vendor/peerjs.min.js')}catch{return again()}
 if(run!==G.run)return;peer?.destroy();const p=peer=new Peer(window.PEER_OPTS);p.on('error',()=>{if(p===peer)again()});
 p.on('open',()=>{if(run!==G.run)return;const c=G.link=p.connect(PRE+G.room,{reliable:true});
  c.on('open',()=>{clearTimeout(G.timer);G.lost=false;G.up=true;if(G.name)hello();gdraw()});
  c.on('close',()=>{if(c===G.link){G.up=false;again()}});
  c.on('data',d=>{if(d?.k==='out'){G.v=null;G.name='';gsave();gdraw()}
   else if(d?.k==='v'){if(d.cur!==G.v?.cur||d.view!==G.v?.view||d.you.cards.length!==G.v?.you.cards.length){G.slot=null}if(d.claim&&d.claim.taken[G.slot]!=null)G.slot=null;if(d.view!=='place')G.guess=1990;G.due=typeof d.left==='number'?Date.now()+d.left:0;G.sent=G.sent&&d.view==='place'&&d.you.turn&&G.v?.view==='place';G.v=d;gdraw()}})})};
const hello=()=>G.link.send({k:'join',name:G.name,tok:G.tok});
const gsave=()=>{try{localStorage.setItem('jahrgangG',JSON.stringify({tok:G.tok,name:G.name,room:G.room,lang:S.lang}))}catch{}};
const gdraw=()=>{const keep=document.getElementById('gname')?.value;document.documentElement.lang=S.lang;const v=G.v,head=(h,cls='mid')=>`<header class="${cls}"><div class="bar"><span></span>${lang()}</div>${G.lost?`<p role="alert"><b>${t('lost')}</b></p>`:''}${h}</header>`;let h;
 if(!v)h=head(`${disc('','spin')}<h1>${NAME}</h1><p>${t('sub')}</p>`,'hero')+`<main>${G.name||!G.up?`<h2>${t('conn')}</h2>`:`<form id="gjoin"><h2><label for="gname">${t('joinas')}</label></h2><input id="gname" maxlength="20" autocomplete="off"><button class="main" style="margin-top:12px">${t('join')}</button></form>`}</main>`;
 else if(v.view==='home')h=head(`<h1>${E(v.you.name)}</h1>${disc('?','spin')}`)+`<main class="song"><h2>${t('lobby')}</h2>${v.you.tm?`<p>${E(v.you.tm)}</p>`:''}</main>`;
 else{const y=v.you,act=v.view==='place'&&y.turn&&!G.lost,s=v.song,ex=v.mode==='exact';
  h=(s?head(`<p class="big verdict">${verdict(s,v.mode)}</p>${disc(E(s.c.y))}`,'mid '+(s.right?'good':'bad')):head(`<h1>${v.view==='end'?t(v.end.k,v.end.p):v.claim?t('claimq'):y.turn?t(v.team?'teamturn':'yourturn'):t('turn',v.cur)}</h1>${v.view==='place'&&!y.turn?`<p>${t('wait')}</p>`:''}${act&&v.mode==='blitz'?clock:''}${v.claim?`<p>${t(y.turn?'claimme':v.claim.can?'claim2':v.claim.did?'claimed':'claimno',v.cur)}</p>`:''}`,v.view==='end'?'mid good':'mid'))
  +`<main>${s?songInfo(s.c):''}${s&&s.thief?`<p class="hint" style="text-align:center">${t('stealok',s.thief)}</p>`:''}${v.claim?line(v.claim.cards,G.slot,v.claim.can?'data-gslot':'',v.claim.taken):`${act?`<h2>${ask(T[S.lang].year[v.src]?v.src:'')}</h2>${['say','saywork','sayartist'].includes(v.say)?`<p>${t(v.say)}</p>`:''}${y.use?`<button class="wide" id="gswap" style="margin:8px 0" ${v.ready?'':'disabled'}>${t('swap')} (${E(y.n)})</button>`:''}`:v.view==='end'||ex?'':`<h2>${t(v.team?'teamline':'yourline')}</h2>`}${v.view==='end'?'':ex?act?dial(G.guess,'g'):'':line(y.cards,G.slot,act?'data-gslot':'')}`}${board(v.scores,v.mode)}</main>${v.claim?.can?`<div class="foot"><button class="main" id="gclaim" ${G.slot==null||G.lost?'disabled':''}>${t('claimgo')}</button></div>`:act?`<div class="foot"><button class="main" id="greveal" ${(!ex&&G.slot==null)||!v.ready||G.sent?'disabled':''}>${t('ok')}</button></div>`:''}`}
 app.innerHTML=h;const n=document.getElementById('gname');if(n&&keep)n.value=keep};
const guest=room=>{let o;try{o=JSON.parse(localStorage.getItem('jahrgangG'))}catch{}
 G={room,run:0,slot:null,guess:1990,due:0,v:null,up:false,tok:o?.tok&&/^[a-z0-9]{16}$/.test(o.tok)?o.tok:rnd(16),name:o?.room===room&&o.name||''};if(o&&T[o.lang])S.lang=o.lang;gsave();gdraw();connect()};
app.addEventListener('submit',e=>{if(!G)return;e.preventDefault();const n=document.getElementById('gname').value.trim();if(!n||!G.up)return;G.name=n;gsave();wake();hello();gdraw()});
app.addEventListener('click',e=>{if(!G)return;const b=e.target.closest('button');if(!b)return;
 if(b.id==='lang'){S.lang=S.lang==='de'?'en':'de';gsave();gdraw()}
 else if(b.dataset.gslot){G.slot=+b.dataset.gslot;gdraw();app.querySelector(`[data-gslot="${G.slot}"]`)?.focus({preventScroll:true})}
 else if(b.id==='greveal'){G.sent=true;G.link.send({k:'reveal',slot:G.slot,year:G.guess});gdraw()}
 else if(b.id==='gless'||b.id==='gmore')turnDial('g',G.guess+(b.id==='gmore'?1:-1))
 else if(b.id==='gclaim')G.link.send({k:'claim',slot:G.slot})
 else if(b.id==='gswap')G.link.send({k:'swap'})});
const turnDial=(id,v)=>{v=Math.max(YMIN,Math.min(YMAX,v));if(id==='g')G.guess=v;else{S.guess=v;save()}const o=document.getElementById(id+'out'),i=document.getElementById(id+'year');if(o)o.textContent=v;if(i)i.value=v};
app.addEventListener('input',e=>{if(e.target.type==='range')turnDial(G?'g':'h',+e.target.value)});
const TCOL=['#e5402b','#2f6fd6','#2f9a5a','#ffd23f','#8a5bd6','#ff8f3a'];
const names=f=>{const L=S.players.map((p,i)=>f(p)?`<li>${S.teams?`<button class="ghost mv" data-mv="${i}">${E(p.name)}</button>`:`<span>${E(p.name)}</span>`}${isOn(p)?`<small>(${t('online')})</small>`:''}<button class="ghost x" data-del="${i}" aria-label="${t('del')}: ${E(p.name)}">${cross}</button></li>`:'').join('');return L?`<ul class="names">${L}</ul>`:''};
// Gemeldete Lieder bleiben nur auf diesem Handy, bis jemand die Liste teilt
const RKEY='foxbeatReports';let REP=[],repui='',repopen=false;try{const r=JSON.parse(localStorage.getItem(RKEY));if(Array.isArray(r))REP=r}catch{}
const saveRep=()=>{try{localStorage.setItem(RKEY,JSON.stringify(REP))}catch{}};
const why=r=>T[S.lang].rep[r.why]||'';
const repText=()=>'Foxbeat, '+T[S.lang].reps.replace('{p}',REP.length)+'\n'+REP.map(r=>`${why(r)}: ${r.t}, ${r.a}${r.f?', '+r.f:''}, ${r.y}, ${r.k}`).join('\n');
const reported=()=>!REP.length?'':`<h2>${t('reps',REP.length)}</h2>${repopen?`<ul class="reps">${REP.map((r,i)=>`<li><span><b>${E(r.t)}</b><small>${E(r.a)}, ${E(r.y)}</small><small>${E(why(r))}</small></span><button class="ghost x" data-unrep="${i}" aria-label="${t('undo')}: ${E(r.t)}">${cross}</button></li>`).join('')}</ul><p>${t('repnote')}</p>`:''}<div class="row seg">${repopen?'':`<button id="repshow">${t('show')}</button>`}${navigator.share?`<button id="repshare">${t('share')}</button>`:''}<button id="repcopy">${t(repui==='copied'?'copied':'copy')}</button></div>${repopen?`<button class="ghost" id="repclear">${t(repui==='clear'?'clearq':'clear')}</button>`:''}`;
const reportBox=()=>{const r=REP.find(x=>x.k===S.song);return `<div class="rep">${r?`<p>${t('repok',why(r))}</p><button class="ghost" id="repundo">${t('undo')}</button>`:repui==='ask'?`<p><b>${t('repq')}</b></p>${Object.keys(T[S.lang].rep).map(k=>`<button class="wide" data-rep="${k}">${E(T[S.lang].rep[k])}</button>`).join('')}`:`<button class="ghost" id="report">${t('report')}</button>`}</div>`};
const copy=async x=>{try{await navigator.clipboard.writeText(x);return true}catch{const a=document.createElement('textarea');a.value=x;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}};
const V={
home:()=>top(`${disc('','spin')}<h1>${NAME}</h1><p>${t('sub')}</p>`,'hero')+`<main>
<h2>${t('who')}</h2><div class="row seg">${[false,true].map(v=>`<button data-teams="${v?1:0}" aria-pressed="${S.teams===v}">${t(v?'teamm':'solom')}</button>`).join('')}</div><form id="add" class="row" style="margin-top:8px"><input id="pname" maxlength="20" autocomplete="off" aria-label="${t('name')}" placeholder="${t('name')}"><button class="fit">${t('add')}</button></form>
${S.teams?`<div class="teams">${Array.from({length:S.tn},(_,i)=>`<div class="team" style="--c:${TCOL[i]}"><b>${E(teamName(i))}</b>${names(p=>p.tm===i)}</div>`).join('')}</div><p>${t('teamnote')}</p><div class="row seg"><button id="tless" ${S.tn<3?'disabled':''}>${t('tless')}</button><button id="tmore" ${S.tn>5?'disabled':''}>${t('tmore')}</button></div>`:names(()=>true)}${HOSTED?`<div style="margin-top:12px">${invite()}</div>`:''}
<h2>${t('pick')}</h2><div class="cats">${CATS.map(c=>`<button class="cat" data-cat="${c}" aria-pressed="${S.cats.includes(c)}" style="--c:${COL[c]}"><span>${E(T[S.lang].cats[c])}${c==='screen'&&!S.cats.includes(c)?`<small>${t('catnote')}</small>`:''}</span></button>${c==='screen'&&S.cats.includes(c)?`<div class="subs">${SUBS.map(k=>`<button data-sub="${k}" aria-pressed="${S.subs.includes(k)}">${E(T[S.lang].subs[k])}</button>`).join('')}</div>`:''}`).join('')}</div>
<h2>${t('level')}</h2><div class="row seg lv">${Object.keys(LEVELS).map(k=>`<button data-level="${k}" aria-pressed="${S.level===k}">${t(k)}</button>`).join('')}</div><p>${t(S.level+'2')}</p>
<h2>${t('decs')}</h2><div class="chips">${['all',...DECS].map(d=>`<button data-dec="${d}" aria-pressed="${d==='all'?!S.decs.length:S.decs.includes(d)}">${d==='all'?t('decall'):d?d+t('decs1'):t('dec0')}</button>`).join('')}</div><p>${S.cats.length?t('about',amount()):''}</p>
<h2>${t('rules')}</h2><button class="wide sum" id="more" aria-expanded="${S.more}"><span>${[t(S.mode),t({none:'bonus0s',swap:'swapb',steal:'stealb'}[bonus()]),...S.mode==='lives'?[]:[t('goaln',S.goal)]].join(', ')}</span><u>${t(S.more?'done':'change')}</u></button>
${S.more?`<h3>${t('mode')}</h3><div class="src">${MODES.map(k=>`<button data-mode="${k}" aria-pressed="${S.mode===k}"><b>${t(k)}</b><small>${t(k+'2')}</small></button>`).join('')}</div>
<h3>${t('bonus')}</h3><div class="row seg">${['none','swap','steal'].map(k=>`<button data-bonus="${k}" aria-pressed="${bonus()===k}" ${k==='steal'&&!canSteal()?'disabled':''}>${t({none:'none',swap:'swapb',steal:'stealb'}[k])}</button>`).join('')}</div><p>${t({none:'bonus0',swap:'bonus1',steal:'bonus2'}[bonus()])}</p>
${S.mode==='lives'?'':`<h3>${t('goal')}</h3><div class="row seg">${goals().map(n=>`<button data-goal="${n}" aria-pressed="${S.goal===n}">${n}</button>`).join('')}</div>`}`:''}
${reported()}</main><div class="foot"><p id="msg" role="status">${HOSTED?S.msg?t(S.msg):'':t('mute')}</p><button class="main" id="start" ${HOSTED?'':'disabled'}>${t('start')}</button></div>`,
place:()=>{const m=me(),rem=isOn(m)&&!S.local,c=DECK[S.song],ex=S.mode==='exact',k=sayKey(c);return top(`<h1>${t('turn',m.name)}</h1>${rem||S.players.length>1?`<p>${t(rem?'remote':'place',m.name)}</p>`:''}<div style="height:12px"></div>${player()}${S.mode==='blitz'?clock+(S.due||autoplay()?'':`<p>${t('blitzgo')}</p>`):''}`,'mid')+`<main><h2 id="q">${ask(c.f&&c.c)}</h2><p id="say">${k?t(k):''}</p>${canBonus()&&!rem?`<button class="wide" id="swap" style="margin:8px 0">${t('swap')} (${m.swaps})</button>`:''}${ex?rem?'':dial(S.guess,'h'):line(m.cards,S.slot,rem?'':'data-slot')}${scores()}</main><div class="foot">${rem?`<button class="wide" id="local">${t('here2')}</button>`:`<button class="main" id="reveal" ${canReveal()?'':'disabled'}>${t('ok')}</button>`}</div>`},
claim:()=>{const m=me(),L=thieves(),w=S.who!=null?S.players[S.who]:null;return top(`<h1>${t('claimq')}</h1><p>${t('claim2',m.name)}</p>${clip.id===S.song&&clip.state==='ready'?`<div style="height:12px"></div>${player()}`:''}`,'mid')+`<main>${w?`<h2>${t('claimat',w.name)}</h2>${S.mode==='origin'&&DECK[S.song].f?`<p>${t('saywork')}</p>`:''}`:L.length?`<h2>${t('claimwho')}</h2><div class="who">${L.map(p=>`<button data-who="${S.players.indexOf(p)}">${E(p.name)}</button>`).join('')}</div>`:''}${line(m.cards,S.cslot,w?'data-claim':'',taken())}</main><div class="foot">${w?`<div class="row"><button id="cancel">${t('cancel')}</button><button class="main" id="claimgo" ${S.cslot==null?'disabled':''}>${t('claimgo')}</button></div>`:`<button class="main" id="resolve">${t('ok')}</button>`}</div>`},
result:()=>{const c=DECK[S.song],q=asks(),yn=(k,x)=>`<h2 style="text-align:center">${x}</h2><div class="row seg">${[true,false].map(v=>`<button data-ans="${k}" data-v="${v?1:0}" aria-pressed="${S[k]===v}">${t(v?'jy':'jn')}</button>`).join('')}</div>`,n=me().name,th=S.thief!=null?S.players[S.thief].name:'';
 const txt=S.mode==='exact'?t('gain'+S.gain,n):S.mode==='lives'?t(q.point?'safe':me().lives>1?'hurt':'out',n):q.steal?t('stole',th):t(q.point?'keep':'lose',n);
 return top(`<p class="big verdict" role="status">${verdict(S,S.mode)}</p>${disc(c.y,S.okf==null&&S.oka==null?'pop':'')}`,'mid '+(S.right?'good':'bad'))+`<main>${songInfo(c)}${S.mode==='exact'?`<p style="text-align:center">${t('tipp',S.guess)}</p>`:''}${th?`<p class="hint" style="text-align:center">${t('stealok',th)}</p>`:''}${q.needF?yn('okf',(th?E(th)+': ':'')+t('askf',T[S.lang].kind[c.c])):''}${q.needA?yn('oka',t('aska')):''}${q.done?`<p class="hint" style="text-align:center">${txt}${q.needA&&S.oka?' '+t('gotswap',n):''}</p>`:''}${reportBox()}</main><div class="foot"><button class="main" id="next" ${q.done?'':'disabled'}>${t('next')}</button></div>`},
end:()=>{const e=endText();return top(`<h1>${t(e.k,e.p)}</h1>${S.mode!=='lives'&&Math.max(...S.players.map(pts))<S.goal?`<p>${t('empty')}</p>`:''}${disc(e.n,'spin')}`,'mid good')+`<main>${scores()}</main><div class="foot"><button class="main" id="again">${t('again')}</button></div>`}};
const endText=()=>{if(S.mode==='lives'&&S.players.length<2)return {k:'solo',p:won(S.players[0]),n:won(S.players[0])};const m=Math.max(...S.players.map(pts)),w=S.players.filter(p=>pts(p)===m).map(p=>p.name);return {k:w.length>1?'tie':'win',p:w.join(', '),n:m}};
// Welche Fragen nach dem Auflösen offen sind und ob die Runde zählt
const asks=()=>{const c=DECK[S.song],win=S.right||S.thief!=null,needF=win&&S.mode==='origin'&&!!c.f,ok=win&&(!needF||S.okf===true),point=ok&&S.right,needA=point&&bonus()!=='none';return {needF,needA,point,steal:ok&&!S.right,done:(!needF||S.okf!=null)&&(!needA||S.oka!=null)}};
const canBonus=()=>me().swaps>0&&bonus()==='swap'&&S.deck.length>0;
// Stehlen: Wer nicht dran ist, setzt vor dem Auflösen eine Karte auf eine andere Stelle. Jede Stelle nur einmal, jeder nur einmal pro Lied.
const thieves=()=>bonus()!=='steal'?[]:S.players.filter((p,i)=>i!==S.cur&&p.swaps>0&&!S.claims.some(x=>x.i===i));
const taken=()=>({[S.slot]:me().name,...Object.fromEntries(S.claims.map(x=>[x.slot,S.players[x.i].name]))});
const claim=(i,slot)=>{const p=S.players[i];if(S.view!=='claim'||!p||!thieves().includes(p)||slot<0||slot>me().cards.length||taken()[slot]!=null)return;
 p.swaps--;S.claims.push({i,slot});if(S.who===i||S.cslot===slot)S.cslot=null;if(S.who===i)S.who=null;draw()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const draw=(scroll)=>{document.documentElement.lang=S.lang;needClip();app.innerHTML=V[S.view]();save();cast();if(scroll)scrollTo(0,0)};
let shown=0;const go=v=>{shown=Date.now();repui='';if(v==='home')disband();if(v==='home'||v==='end')audio.pause();S.view=v;S.ask=false;draw(true)};
// Auf Easy kein Lied, das nur 1 oder 2 Jahre neben einer Karte des Spielers liegt, solange es in der Nähe ein anderes gibt. Gleiches Jahr ist erlaubt, das passt auf beiden Seiten
const draw1=()=>{const D=S.deck;if(S.level==='easy'&&S.mode!=='exact'){const ys=me().cards.map(year);for(let i=D.length-1;i>=((S.later||[]).find(x=>D.length>x)||0)&&i>D.length-31;i--)if(ys.every(y=>{const g=Math.abs(y-DECK[D[i]].y);return !g||g>2}))return D.splice(i,1)[0]}return D.pop()};
const deal=()=>{S.slot=null;S.local=S.late=false;S.claims=[];S.who=S.cslot=S.thief=null;S.due=0;S.guess=1990;if(!S.deck.length)return go('end');S.song=draw1();S.heard=[...S.heard||[],S.song].slice(-2000);S.okf=S.oka=null;go('place')};
const fits=i=>{const cs=me().cards,y=DECK[S.song].y;return (i===0||year(cs[i-1])<=y)&&(i===cs.length||year(cs[i])>=y)};
const reveal=late=>{S.due=0;if(late!==true&&S.slot!=null&&thieves().length){S.who=S.cslot=null;return go('claim')}resolve(late)};
const resolve=late=>{const y=DECK[S.song].y;S.okf=S.oka=S.thief=null;S.late=late===true;
 if(S.mode==='exact'){S.off=Math.abs(S.guess-y);S.gain=S.off===0?3:S.off<=2?2:S.off<=5?1:0;S.right=S.gain>0}
 else{S.right=!S.late&&S.slot!=null&&fits(S.slot);if(!S.right)S.thief=S.claims.find(x=>fits(x.slot))?.i??null}
 go('result')};
const swap=()=>{if(bonus()==='swap'&&canBonus()){me().swaps--;deal()}};
const next=()=>{const q=asks(),m=me();if(!q.done)return;
 if(S.mode==='exact')m.score+=S.gain;else if(q.point)m.cards.splice(S.slot,0,S.song);else if(q.steal){const cs=S.players[S.thief].cards,i=cs.findIndex(e=>year(e)>DECK[S.song].y);cs.splice(i<0?cs.length:i,0,S.song)}else if(S.mode==='lives')m.lives--;
 if(q.needA&&S.oka)m.swaps++;
 const L=S.players;if(S.mode==='lives'){const alive=L.filter(p=>p.lives>0).length;if(alive<(L.length>1?2:1))return go('end');do S.cur=(S.cur+1)%L.length;while(L[S.cur].lives<1);return deal()}
 S.cur=(S.cur+1)%L.length;if(S.cur===0&&L.some(p=>pts(p)>=S.goal))go('end');else deal()};
const ensure=cats=>Promise.all(cats.filter(c=>!LIST[c]).map(c=>script('data/'+c+'.js?'+VER)));
// Jedes Lied kommt pro Spiel nur einmal vor: gleiche Aufnahme, gleicher Titel vom selben Interpreten oder aus demselben Werk zählt als dasselbe Lied
const unique=L=>{const seen=new Set;return L.filter(k=>{const c=DECK[k],n=norm(c.t)||c.t,ks=[c.id,n+'|'+norm(c.a.split(',')[0]),...c.f?[n+'||'+norm(c.f)]:[]];if(ks.some(x=>seen.has(x)))return false;ks.forEach(x=>seen.add(x));return true})};
// Werk eines Liedes, unabhängig von Schreibweise, Staffel und Kategorie. Lieder ohne Werk stehen für sich
const work=k=>{const f=DECK[k].f;return f?'w:'+(norm(f.replace(/^the /i,'').replace(/,? (season|staffel) .*$/i,'').replace(/ \((serie|film|\d{4})\)$/i,'').replace(/ II$/,' 2').replace(/ III$/,' 3'))||f):k};
let busy=false;
const begin=async()=>{if(busy)return;S.msg='';
 const home=m=>{disband();S.msg=m;S.view='home';draw()},units=S.teams?S.tn:folk().length;
 if(!S.cats.length||!units)return home('need');
 busy=true;if(S.cats.some(c=>!LIST[c])){S.msg='loading';draw()}
 try{await ensure(S.cats)}catch{return home('loaderr')}finally{busy=false}
 S.msg='';const bad=new Set(REP.map(r=>r.k)),pick=lv=>shuffle(S.cats.flatMap(c=>LIST[c]).filter(k=>lv.includes(DECK[k].l)&&(!k.startsWith('screen:')||S.subs.includes(DECK[k].c))&&inDec(DECK[k].y)&&!bad.has(k))),d=unique(pick(LEVELS[S.level]));
 // Kleine Auswahl auf Easy: Lieder der nächsten Stufe kommen nach allen leichten
 const have=new Set(d),ws=new Set(d.map(work)),more=S.level==='easy'&&d.length<units*8?unique([...d,...pick([2])]).filter(k=>!have.has(k)&&!ws.has(work(k))&&ws.add(work(k))):[];
 if(d.length+more.length<units*4)return home('few');
 // Zuletzt gehörte Werke und Lieder nach hinten, Kategorien gleichmäßig mischen. Jeder Film, jede Serie und jedes Spiel kommt erst wieder dran, wenn alle anderen durch sind
 const old=new Map;(S.heard||[]).forEach((k,i)=>{old.set(k,i+1);if(DECK[k])old.set(work(k),i+1)});const at=k=>old.get(k)||0;
 d.sort((a,b)=>at(work(b))-at(work(a))||at(b)-at(a));
 const nth=new Map,rounds=[];[...d].reverse().forEach(k=>{const w=work(k),n=nth.get(w)||0;nth.set(w,n+1);(rounds[n]=rounds[n]||[]).unshift(k)});
 const deck=[];for(const r of rounds){let P=S.cats.map(c=>r.filter(k=>k.startsWith(c+':')));while((P=P.filter(p=>p.length)).length)deck.unshift(P[Math.random()*P.length|0].pop())}
 const rest=deck.length-(rounds[0]||[]).length;deck.splice(rest,0,...more);S.later=[rest+more.length,rest];
 disband();if(S.teams){spread();S.people=S.players;S.players=Array.from({length:S.tn},(_,i)=>({name:teamName(i)}))}
 S.players.forEach(fresh);clip={id:null,state:'load'};S.deck=deck;S.cur=0;deal()};
const add=n=>S.players.push({name:n,cards:[],...S.teams?{tm:smallest()}:{}});
app.addEventListener('submit',e=>{if(G)return;e.preventDefault();const n=document.getElementById('pname').value.trim();if(!n)return;
 S.msg=S.players.some(p=>p.name.toLowerCase()===n.toLowerCase())?'dup':'';if(!S.msg)add(n);draw();document.getElementById('pname').focus()});
app.addEventListener('click',e=>{if(G)return;wake();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(repui==='copied'||repui==='clear'&&b.id!=='repclear')repui='';
 const typed=document.getElementById('pname')?.value;
 const redraw=()=>{draw();if(typed&&document.getElementById('pname'))document.getElementById('pname').value=typed};
 if(d.cat){S.msg='';const on=S.cats.includes(d.cat),part=d.cat==='screen'&&S.subs.length<SUBS.length;if(d.cat==='screen')S.subs=[...SUBS];if(on&&!part)S.cats=S.cats.filter(c=>c!==d.cat);else if(!on)S.cats=[...S.cats,d.cat];redraw();app.querySelector(`[data-cat=${d.cat}]`).focus({preventScroll:true})}
 else if(d.del){S.players.splice(+d.del,1);redraw()}
 else if(d.mode){const i=Math.max(0,goals().indexOf(S.goal));S.mode=d.mode;S.goal=goals()[i];redraw()}
 else if(d.bonus){S.bonus=d.bonus;redraw()}
 else if(d.sub){S.msg='';S.subs=S.subs.includes(d.sub)?S.subs.filter(k=>k!==d.sub):[...S.subs,d.sub];if(!S.subs.length){S.subs=[...SUBS];S.cats=S.cats.filter(c=>c!=='screen')}redraw();app.querySelector(`[data-sub=${d.sub}]`)?.focus({preventScroll:true})}
 else if(d.level){S.level=d.level;S.msg='';redraw()}
 else if(d.dec){S.msg='';const n=+d.dec;S.decs=d.dec==='all'?[]:S.decs.includes(n)?S.decs.filter(x=>x!==n):[...S.decs,n];if(S.decs.length===DECS.length)S.decs=[];redraw()}
 else if(d.teams){S.teams=d.teams==='1';S.msg='';if(S.teams)spread();redraw()}
 else if(d.mv){const p=S.players[+d.mv];p.tm=(p.tm+1)%S.tn;redraw()}
 else if(d.rep){const c=DECK[S.song];REP.push({k:S.song,t:c.t,a:c.a,f:c.f,y:c.y,why:d.rep});saveRep();repui='';draw()}
 else if(d.unrep){REP.splice(+d.unrep,1);saveRep();redraw()}
 else if(d.who){S.who=+d.who;S.cslot=null;draw()}
 else if(d.claim){S.cslot=+d.claim;draw();app.querySelector(`[data-claim="${d.claim}"]`).focus({preventScroll:true})}
 else if(d.ans){S[d.ans]=d.v==='1';if(d.ans==='okf')S.oka=null;draw();app.querySelector(`[data-ans=${d.ans}][data-v="${d.v}"]`).focus({preventScroll:true})}
 else if(d.goal){S.goal=+d.goal;redraw()}
 else if(d.slot){S.slot=+d.slot;draw();app.querySelector(`[data-slot="${d.slot}"]`).focus({preventScroll:true})}
 else switch(b.id){
 case'lang':S.lang=S.lang==='de'?'en':'de';if(S.people)S.players.forEach((p,i)=>p.name=teamName(i));redraw();break;
 case'more':S.more=!S.more;redraw();break;
 case'tmore':case'tless':S.tn+=b.id==='tmore'?1:-1;spread();redraw();break;
 case'report':repui='ask';draw();app.querySelector('.rep').scrollIntoView({block:'center'});break;
 case'repundo':REP=REP.filter(r=>r.k!==S.song);saveRep();repui='';draw();break;
 case'repshow':repopen=true;redraw();break;
 case'repshare':navigator.share({text:repText()}).catch(()=>{});break;
 case'repcopy':copy(repText()).then(ok=>{if(ok&&S.view==='home'){repui='copied';lobby()}});break;
 case'repclear':if(repui==='clear'){REP=[];repopen=false;repui='';saveRep()}else repui='clear';redraw();break;
 case'start':{const n=typed?.trim();if(n&&!S.players.some(p=>p.name.toLowerCase()===n.toLowerCase()))add(n);begin();break}
 case'again':begin();break;
 case'cancel':S.who=S.cslot=null;draw();break;
 case'claimgo':if(S.who!=null&&S.cslot!=null)claim(S.who,S.cslot);break;
 case'resolve':if(Date.now()-shown>600)resolve();break;
 case'hless':case'hmore':turnDial('h',S.guess+(b.id==='hmore'?1:-1));break;
 case'skip':clip.id=null;S.deck.length?(S.deck.unshift(S.song),deal()):go('end');break;
 case'swap':swap();break;
 case'local':S.local=true;draw();break;
 case'invite':openRoom();break;
 case'play':audio.paused?audio.play().catch(()=>{}):audio.pause();break;
 case'reveal':reveal();break;
 case'next':next();break;
 case'quit':if(S.view==='end')go('home');else{S.ask=true;draw(true)}break;
 case'stay':S.ask=false;draw();break;
 case'really':go('home');break}
});
const start=async d=>{let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(o&&V[o.view]&&T[o.lang]){const cs=(o.cats||[]).filter(c=>CATS.includes(c));if(cs.length!==(o.cats||[]).length){o.view='home';o.cats=cs.length?cs:S.cats}delete o.pool;if(!LEVELS[o.level])delete o.level;if(!Array.isArray(o.subs)||!o.subs.length)delete o.subs;
 if(o.view!=='home')try{await ensure(o.cats)}catch{o.view='home'}
  const ids=[...(o.deck||[]),o.song,...o.players.flatMap(p=>p.cards||[])].filter(x=>typeof x==='string');if(o.view!=='home'&&!ids.every(k=>DECK[k]))o.view='home';S={...S,...o};if(S.view==='home')disband()}
 S.msg='';if(!HOSTED)S.view='home';draw();if(HOSTED&&S.room)openRoom()};
window.claude?.hot?.snapshot(()=>({S}));
addEventListener('hashchange',()=>location.reload());
const inv=HOSTED&&/^#j-([a-z0-9]{8})$/.exec(location.hash);
if(inv)guest(inv[1]);else window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
})();
