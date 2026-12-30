// Festknappen 1.0.0-beta.2 — the build embeds index.html here.
const game = "<!doctype html><html lang=\"da\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Festknappen · Spil</title>\n<style>\n*{box-sizing:border-box}body{margin:0;background:#100b13;color:#fff4d9;font:500 clamp(15px,3.2vmin,26px) system-ui;text-align:center;overflow:hidden;--gold:#ffda8b}\nbody:before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at 50% 47%,var(--glow,#5a131d),transparent 65%),repeating-conic-gradient(from 6deg,#fff1ce06 0 7deg,transparent 7deg 14deg);z-index:-3}\nbody:after{content:'';position:fixed;inset:2vmin;border:1px solid #d6ae6366;outline:1px solid #d6ae6333;outline-offset:5px;pointer-events:none}\nheader,footer{position:absolute;left:5%;right:5%;display:flex;justify-content:space-between;align-items:center;color:var(--gold);font-size:clamp(11px,2.1vmin,19px);letter-spacing:.13em;font-weight:700}\nheader{top:4vh}footer{bottom:4vh;justify-content:center;letter-spacing:.04em}\nbutton,select{cursor:pointer;border:1px solid #efcd8566;border-radius:40px;padding:.65em 1.15em;background:#251822;color:var(--gold);font:inherit;touch-action:manipulation}\nbutton:active{transform:scale(.96)}main{position:absolute;inset:12% 4% 15%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2vmin;overflow:auto}\nh1,h2,p{margin:0}h1{font: bold min(9vmin,10vw) Georgia;color:var(--gold)}h2{font-size:4vmin}p{max-width:34em;line-height:1.35;text-wrap:balance}\nsmall{font-size:.76em;color:#e3cda9}#ring{width:min(59vh,81vw);aspect-ratio:1;position:relative;background:conic-gradient(#ffe69d var(--p,100%),#271923 0);padding:5px;border-radius:50%;box-shadow:0 12px 25px #000b}\n#press{width:100%;height:100%;padding:0;border:0;background:radial-gradient(ellipse at 46% 12%,#ff8270,#ed222b 33%,#bd0013 68%,#5f0007 90%);box-shadow:inset 0 -2vmin #5b010b,inset 0 1vmin 2vmin #fff6,0 0 0 .7vmin #240e0b,0 0 0 1.2vmin #9c5922;border-radius:50%;color:#fff8dd;text-shadow:0 .45vmin .6vmin #690707;font-size:min(10vh,14vw);font-weight:1000;letter-spacing:.04em;animation:pulse 2s infinite alternate}\n#rim{width:100%;height:100%;padding:8%;border-radius:50%;background:conic-gradient(#784119,#ffeeb9,#a76c2a,#ffe39a,#784119,#ffeeb9,#a76c2a,#ffe39a,#784119)}\n#press span{display:block;font:italic .31em Georgia;letter-spacing:.04em}\n.lock #rim{opacity:.25}.lock #press{animation:none}#clock{position:absolute;inset:0;display:grid;place-content:center;font:bold min(11vh,14vw) Georgia;pointer-events:none;font-variant-numeric:tabular-nums}\n@keyframes pulse{to{filter:brightness(1.16);transform:scale(1.02)}}@keyframes drift{to{transform:translateY(-110vh) rotate(240deg)}}i{position:fixed;bottom:-4vh;background:#ffcd76;border-radius:50%;pointer-events:none;animation:drift linear infinite;z-index:-1}\n@keyframes turn{from{transform:translateY(-100%) rotate(-180deg);opacity:0}}@keyframes print{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}@keyframes sway{to{transform:rotate(12deg) translateY(-8%)}}\n.big{font:bold 14vmin Georgia;animation:turn .65s;color:var(--gold)}.a0,.a6{animation:sway .45s alternate infinite}.a5{animation:pulse .9s infinite alternate;filter:drop-shadow(0 0 22px violet)}.a2{animation:pulse .5s infinite alternate}\n.paper{background:#fff1cf;color:#25131d;padding:3vmin;box-shadow:0 -6px #0008;font-family:monospace;animation:print 1.4s;max-width:90%}.a4+p,.a4~p{animation:print 1s}\ndialog{background:#1b121c;color:#fff5da;border:1px solid #daaf6c;border-radius:18px;width:min(580px,94%);font-size:17px}dialog::backdrop{background:#000b}dialog>*{margin:7px auto}input{max-width:100%}#tests{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}#tests button{font-size:14px}#msg{position:fixed;bottom:15%;left:50%;transform:translateX(-50%);background:#201423;color:white;border-radius:2em;padding:.6em 1em;z-index:5;pointer-events:none}\n@media(max-aspect-ratio:4/5){header{letter-spacing:0}main{inset:12% 6% 18%}footer{font-size:14px}p{font-size:18px}}\nmain:has(section){gap:1.2vmin}main:has(section) .big{font-size:10vmin}main:has(section) h1{font-size:min(7vmin,9vw)}.paper{padding:1.8vmin;margin:auto}section{max-width:100%}#reel{font-size:min(14vmin,20vw)}@media(max-height:500px){main:has(section){justify-content:safe center}}footer{pointer-events:none}\n\n.slot{width:min(94%,760px);display:grid;justify-items:center;gap:1.75vmin}\n.slot h1{font-size:min(7vh,9vw);text-shadow:0 3px #8e3f12}\n.machine{display:flex;gap:1.3vmin;background:linear-gradient(120deg,#9a5419,#ffebac,#ac651f,#ffe7a9);padding:1.6vmin;border-radius:3vmin;box-shadow:0 5px 0 #673315,0 12px 30px #0009}\n.machine b{color:#c51421;display:grid;place-items:center;width:min(17vh,23vw);height:min(18vh,25vw);font:900 min(13vh,17vw) Georgia;background:linear-gradient(#c9a674,#fffae9 30%,#fff5cd 70%,#c9a674);border-radius:1.6vmin;box-shadow:inset 0 0 1vmin #4f1c0c99}\n.machine b.roll{filter:blur(1px)}.slot button{background:linear-gradient(#fa4438,#a10717);border:2px solid #ffc45f;color:#fff4d9;font-weight:900;min-width:12em;box-shadow:0 4px #5f0c13}\n.slot button:disabled{opacity:.6}.slot small{letter-spacing:.1em}.slot p{font-size:clamp(15px,3.15vmin,26px)}.slot em{color:#ffe59c;font-style:normal;font-size:.81em}\n#gate{width:min(310px,86vw);padding:14px}\n#pad{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}\n#pad button{padding:0;min-height:44px;height:min(10vh,58px);font-size:22px;border-radius:15px;touch-action:manipulation}\n#pinStatus{color:var(--gold);font:600 19px/32px system-ui;min-height:32px}\n#hostButton[hidden]{display:none}\n</style>\n<header><span>✦ FESTKNAPPEN</span><button id=\"hostButton\" onclick=\"openHost()\">Vært ⚙</button></header>\n<main id=\"stage\"></main><footer id=\"law\"></footer><aside hidden id=\"msg\"></aside>\n<dialog id=\"gate\" aria-labelledby=\"gateTitle\">\n<b id=\"gateTitle\">Værtskode</b>\n<div id=\"pinStatus\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"pad\"></div>\n<button onclick=\"gate.close()\">Annuller</button>\n</dialog>\n<dialog id=\"settings\"><b>Værtsmenu</b><p id=\"stats\"></p><button onclick=\"settings.close()\">Tilbage</button> <button onclick=\"document.documentElement.requestFullscreen?.().catch(()=>note('Brug F11 til fuld skærm'))\">Fuld skærm</button>\n<label><input id=\"sound\" type=\"checkbox\" checked> Lydeffekter</label>\n<p>Prøv et udfald uden at ændre festen</p><div id=\"tests\"></div>\n<button onclick=\"finish()\">Afslut runde / vis knap</button><button onclick=\"if(confirm('Slet pausen, loven, historikken og alle gevinster, og fyld lageret op?')){s={};save();finish()}\">Nulstil festen</button></dialog>\n<script>\n// The standalone demo is unlocked. The dashboard injects a validated PIN or hides the menu.\nconst hostPin=null;\nconst hostButton=document.getElementById('hostButton'),gate=document.getElementById('gate'),pad=document.getElementById('pad'),pinStatus=document.getElementById('pinStatus');\nlet digits='',failures=0,lockedUntil=0,gateTimeout,hostTimeout;\nfunction lockHost(){clearTimeout(hostTimeout);clearTimeout(gateTimeout);digits='';gate.close();settings.close()}\nfunction renewHost(){clearTimeout(hostTimeout);if(hostPin&&settings.open)hostTimeout=setTimeout(lockHost,30000)}\nfunction showHost(){settings.showModal();renewHost()}\nfunction openHost(){\n if(hostPin===null)return showHost();\n if(!hostPin)return;\n digits='';pinStatus.textContent='○ ○ ○ ○';gate.showModal();armGate()\n}\nfunction armGate(){clearTimeout(gateTimeout);gateTimeout=setTimeout(()=>gate.close(),20000)}\nfunction enterDigit(key){\n if(!gate.open||!hostPin)return;\n armGate();\n if(Date.now()<lockedUntil){pinStatus.textContent='Vent '+Math.ceil((lockedUntil-Date.now())/1000)+' sek.';return}\n if(key==='⌫')digits=digits.slice(0,-1);\n else if(/^[0-9]$/.test(key))digits+=key;\n pinStatus.textContent=('●'.repeat(digits.length)+'○'.repeat(4-digits.length)).split('').join(' ');\n if(digits.length!==4)return;\n const valid=digits===hostPin;digits='';\n if(valid){failures=0;gate.close();showHost();return}\n pinStatus.textContent='Forkert kode';\n if(++failures>=3){failures=0;lockedUntil=Date.now()+15000;pinStatus.textContent='Vent 15 sek.'}\n}\nif(hostPin==='')hostButton.hidden=true;\nif(hostPin){\n hostButton.textContent='🔒 Vært';\n for(const key of '1234567890⌫'){\n  const b=document.createElement('button');b.textContent=key;\n  if(key==='0')b.style.gridColumn='2';\n  if(key==='⌫')b.setAttribute('aria-label','Slet ciffer');\n  b.onclick=()=>enterDigit(key);pad.append(b)\n }\n gate.onkeydown=e=>{if(/^[0-9]$/.test(e.key)||e.key==='Backspace'){e.preventDefault();if(!e.repeat)enterDigit(e.key==='Backspace'?'⌫':e.key)}};\n gate.onclose=()=>{clearTimeout(gateTimeout);digits='';pinStatus.textContent=''};\n settings.onpointerdown=settings.onkeydown=renewHost;\n document.addEventListener('visibilitychange',()=>{if(document.hidden)lockHost()})\n}\nconst pauseSec=300, jackpotChance=0.15;\nconst rows=[\n['🥂','Fællesskål',16,'Skål med den, du har kendt i kortest tid.|Du har ti sekunder til at udbringe en skål for noget, du håber sker i 2027.|Skål med én, du endnu ikke har talt med i aften.|Alle rejser sig. Skål for en beslutning fra 2026, der viste sig at være overraskende god!|Skål for den, der har haft længst til festen.'],\n['🎲','Udfordring',18,'Hold en nytårstale uden at sige »jeg«.|Sælg en serviet til selskabet som årets vigtigste opfindelse.|Efterlign en gæst, indtil nogen gætter hvem.|Fortæl to sandheder og én løgn om dit 2026.|Få nogen til at grine på 30 sekunder.|Hold en takketale for prisen som årets bedste til at sætte ting i opvaskeren.|Forklar dit arbejde til en femårig.|Giv en vejrmelding for stemningen i stuen.|Kommentér den næste skål som en sportsfinale.|Vis dit 2026 med tre ansigtsudtryk.'],\n['🚨','Festpolitiet',14,'Ulovlig omgang med festknappen • 1 shot tequila eller 10 sekunders luftguitar|Parkering på dansegulvet • 2 slurke øl eller 2 dansetrin|Manglende blink ved vending • 1 slurk eller en catwalk gennem stuen|Grov forsømmelse af dansegulvet • 20 sekunders solodans|Overdreven selvhøjtidelighed • Fortæl en pinlig historie|Mistænkeligt godt humør • Del tre komplimenter ud'],\nnull, // ID 3 er reserveret af hensyn til gemte spil og scripts.\n['📜','Den nye lov',10,'Alle skal tiltales med titel og efternavn.|Ingen må sige »ja« eller »nej«.|Man skal skåle, før man siger »2027«.|Alle spørgsmål skal afsluttes med »Deres Majestæt«.|Det er forbudt at pege med en finger. Brug albuen.|Alle skal sige »skift«, når de er færdige med at tale.'],\n['🔮','Spåkuglen',10,'I marts vil du kalde et impulskøb til 2.000 kroner for en investering.|Til sommer bliver du fanget på et gruppefoto midt i en meget ambitiøs dans.|Din største sportspræstation i 2027 bliver at nå en bus, der alligevel venter.|Du finder indre ro i 2027. Den ligger i en jakkelomme sammen med en gammel kvittering.|I februar opretter du en gruppechat. Den bliver straks slået på lydløs.'],\n['⚔️','Duellen',10,'Sten, saks, papir. Først til tre sejre!|Luk øjnene, og sig stop efter 30 sekunder. En gæst tager tid. Tættest på vinder.|Nævn på skift europæiske hovedstæder. Første gentagelse eller fem sekunders stilhed taber.|Se hinanden i øjnene. Første grin taber.|Nævn på skift noget fra nytårsbordet uden at kigge. Første fejl taber.'],\n['777','Jackpot',15,'Du har tre forsøg på den enarmede tyveknægt!'],\n],colors=['#744010','#452776','#69203b','#163d65','#734220','#502483','#183e53','#926415'];\nlet s={},demo=false,busy=false,seq=0,ctx,expiry,tip;\ntry{s=JSON.parse(localStorage.festknappenV7||'{}')}catch{}\nfunction remaining(i){return i===3?6-(s.usedB??(s.bomb?1:0)):2-(s.usedC||0)}\nfunction available(i){return demo?(i===3?6:2)-round.history.filter(v=>v.i===i).length:remaining(i)}\nfunction light(i){if(!demo&&parent!==window)parent.postMessage({fest27:i,task:''},'*')}\nfunction save(){try{localStorage.festknappenV7=JSON.stringify(s)}catch{note('Kan ikke gemme. Hold siden åben.')}}\nfunction note(t){msg.innerText=t;msg.hidden=false;clearTimeout(tip);tip=setTimeout(()=>msg.hidden=true,2600)}\nfunction clickFx(f=650){if(!sound.checked)return;try{ctx??=new AudioContext();ctx.resume();let a=ctx.createOscillator(),g=ctx.createGain();a.type='triangle';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(80,ctx.currentTime+.09);g.gain.value=.12;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.1);a.connect(g).connect(ctx.destination);a.start();a.stop(ctx.currentTime+.11)}catch{}}\nfunction spark(n,fast=false){while(n--){let e=document.createElement('i'),d=fast?1+Math.random()*2:7+Math.random()*15;e.style.cssText='left:'+Math.random()*100+'%;width:'+(fast?9:Math.random()*4+1)+'px;height:'+(fast?16:3)+'px;animation-duration:'+d+'s;animation-delay:'+(-Math.random()*d)+'s;opacity:'+(fast?1:Math.random()*.65)+';'+(fast?'border-radius:0;background:hsl('+Math.random()*60+'deg 95% 68%)':'');document.body.append(e);if(fast)setTimeout(()=>e.remove(),4000)}}\nconst pick=a=>a[Math.floor(Math.random()*a.length)],time=t=>[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':'),left=t=>Math.max(0,Math.ceil(((t||0)-Date.now())/1000)),btn=(t,fn)=>'<button onclick=\"'+fn+'\">'+t+'</button>';\nconst activeIds=rows.flatMap((row,i)=>row?[i]:[]);\nfunction draw(){if(!s.won&&s.last!==7&&Math.random()<jackpotChance)return 7;let options=activeIds.filter(i=>i!==s.last&&i!==7&&!(i===4&&left(s.until)));let w=Math.random()*options.reduce((a,i)=>a+rows[i][2],0);return options.find(i=>(w-=rows[i][2])<0)??0}\nfunction finish(){if(s.round&&!demo){delete s.round;save()}settings.close();seq++;busy=false;demo=false;clearTimeout(expiry);document.body.style.removeProperty('--glow');stage.innerHTML='<div id=\"ring\"><div id=\"rim\"><button id=\"press\" onclick=\"start()\">TRYK<span>På eget ansvar</span></button></div><div id=\"clock\"></div></div>';tick()}\nfunction tick(){\nlet t=left(s.next),l=left(s.until);if(!busy){ring.className=t?'lock':'';ring.style.setProperty('--p',(t?100*(1-t/pauseSec):100)+'%');clock.innerText=t?time(t):''}\nif(s.until&&!l){delete s.until;save();note('Loven er ophævet!');clickFx()}\nlaw.innerText=l?'📜 '+s.rule+' · Brud = 1 slurk · '+time(l):busy?'Alle slurke og shots er frivillige · Alkoholfrit tæller også':'✦   FESTKNAPPEN   ✦';\nstats.innerText=(s.n||0)+' tryk · Jackpot '+(s.won?'vundet':'ledig')+' · '+time(t)+' · Bordbomber '+remaining(3)+'/6 · Konfettirør '+remaining(6)+'/2';\nlet timer=document.getElementById('timer');if(timer)timer.innerText=time(left(+timer.dataset.end))}\nasync function start(test){\nif(test!==undefined&&!activeIds.includes(test))return;\nif(test!==undefined&&s.round)return note('Afslut jackpotrunden først.');if(test===undefined&&(busy||left(s.next)))return note(pick(['Slap nu af, makker.','Din ansøgning er afvist.','Festknappen er på overenskomstmæssig pause.','Tålmodighed er en dyd.']));\nfinish();busy=true;demo=test!==undefined;const id=seq,k=demo?test:draw(),[symbol,title,,pool]=rows[k],items=pool.split('|');let bag=(s['b'+k]||[]).filter(v=>items.includes(v));if(!bag.length)bag=items.slice();let task=pick(demo?items:bag);\nif(!demo){s['b'+k]=bag.filter(x=>x!==task);s.last=k;s.next=Date.now()+pauseSec*1000;s.n=(s.n||0)+1;if(k===4){s.until=0}s.pending=[k,task];save();light(9)}\nclickFx();stage.innerHTML='<small>✦ &nbsp; LYKKEN DREJER &nbsp; ✦</small><div class=\"big\" id=\"reel\"></div>';tick();\nfor(let j=0;j<24;j++){if(id!==seq)return;reel.innerText=Array.from({length:3},()=>rows[pick(activeIds)][0].replace('777','7️⃣')).join(' ');clickFx(450+j*12);await new Promise(r=>setTimeout(r,demo?45:65+j*j*.77))}\nif(id===seq)show(k,task)}\n\nconst prizes=[\n ['7','Guldgaven','Jackpot! Åbn guldgaven foran alle.'],\n ['🍋','Tequila','Du har vundet et shot tequila eller et alkoholfrit shot.'],\n ['🍺','To slurke','Tag to slurke af det, du har i glasset.'],\n ['🎉','Bordbombe','Du har vundet en bordbombe. Hent den hos værten!'],\n ['🎧','DJ','Du vælger det næste nummer på dansegulvet.'],\n ['✦','Nitte','Så tæt på …'],['🎊','Konfettirør','Du har vundet et konfettirør. Hent det hos værten!']\n];\nlet round,rolling=false;\nfunction slots(resume=false){\n rolling=false;round=demo?{history:[]}:s.round;\n document.body.style.setProperty('--glow','#77231f');paint();tick();\n if(!demo)expiry=setTimeout(finish,Math.max(30000,s.next-Date.now()))\n}\nfunction paint(){\n const n=round.history.length,r=round.history[n-1],icons=r?r.icons.map(x=>prizes.some(p=>p[0]===x)?x:'✦'):['✦','✦','✦'];\n const loot=round.history.filter(x=>x.i!==5).map(x=>prizes[x.i][1]);\n stage.innerHTML='<div class=\"slot\"><small>'+(demo?'PRØVE · ':'')+'FORSØG '+Math.min(3,n+1)+' / 3</small><h1>'+(r?.i===0?'JACKPOT!':'Den enarmede tyveknægt')+'</h1><div class=\"machine\">'+icons.map(x=>'<b>'+x+'</b>').join('')+'</div><p id=\"verdict\">'+(r?(r.i===5&&n===3?'Nitte på sidste forsøg!':prizes[r.i][2]):'Tre ens giver gevinst. Tre syvtaller vinder guldgaven.')+'</p><em>'+(loot.length?'Vundet · '+loot.join(' + '):['🍋 Shot','🍺 To slurke',available(3)>0?'🎉 Bordbombe':'',available(6)>0?'🎊 Konfettirør':'','🎧 DJ'].filter(Boolean).join('　'))+'</em>'+btn(n===3?'Færdig':'SPIN  ·  '+(4-(n+1))+' tilbage',n===3?'finish()':'spin()')+'</div>'\n}\nfunction outcome(x){\n const i=x<.1?0:x<.25?1:x<.45?2:x<.60?3:x<.65?6:x<.80?4:5;\n if(i===0&&(round.won||(!demo&&s.won))||(i===3||i===6)&&available(i)<=0)return 4;\n return i\n}\nasync function spin(){\n if(rolling||round.history.length>=3)return;\n rolling=true;const id=seq,i=outcome(Math.random()),icons=Array(3).fill(prizes[i][0]);\n if(i===5){let a=prizes.filter((_,idx)=>idx!==5).map(p=>p[0]);icons[0]=pick(a);icons[1]=pick(a);icons[2]=pick(a.filter(v=>v!==icons[0]))}\n round.history.push({i,icons});if(i===0)round.won=true;\n if(!demo){if(i===0)s.won=true;if(i===3)s.usedB=7-remaining(3);if(i===6)s.usedC=3-remaining(6);save();light(10)}\n stage.querySelector('button').disabled=true;verdict.innerText='Hjulene snurrer …';\n const reels=stage.querySelectorAll('b');\n for(let j=0;j<=26;j++){\n if(id!==seq)return;\n reels.forEach((b,m)=>{let end=12+m*7;if(j<=end){b.className=j===end?'':'roll';b.innerText=j===end?icons[m]:pick(prizes.filter((_,idx)=>idx!==5))[0];if(j===end)clickFx(1000)}});\n if(j%3===0)clickFx(360);await new Promise(r=>setTimeout(r,65+j*2))}\n if(id!==seq)return;rolling=false;paint();if(i!==5)spark(i===0||i===6?105:22,true);\n if(!demo&&i===0&&parent!==window)parent.postMessage({fest27:7,task:prizes[0][2]},'*')\n}\nfunction show(k,task){\nif(!Number.isInteger(k)||!rows[k]||!rows[k][3].split('|').includes(task)){delete s.pending;save();finish();return}\nbusy=true;const [symbol,title]=rows[k];document.body.style.setProperty('--glow',colors[k]);clickFx(1000);\nif(!demo){if(k===4){s.rule=task;s.until=Date.now()+600000};delete s.pending;if(k===7)s.round={history:[]};save();if(k!==7&&window.parent!==window)parent.postMessage({fest27:k,task:k===6?'Vælg en makker':task},'*')}\nif(k===7)return slots();if(k===0)spark(25,true);\nstage.innerHTML=(demo?'<small>PRØVE · '+(k===4?'10 minutter':'Ingen gevinst eller pause')+'</small>':'')+'<div class=\"big a'+k+'\">'+symbol+'</div><h1>'+title+'</h1><section id=\"bodytext\"></section><div id=\"actions\"></div>';\nbodytext.innerHTML='<p>'+task+'</p>';actions.innerHTML=btn('Færdig','finish()');\nif(k===2)bodytext.innerHTML='<div class=\"paper\">BØDE NR. '+String(Number(s.n)||1).padStart(4,'0')+'<hr>'+task.replace(' • ','<hr>')+'</div>';\nif(k===4)bodytext.innerHTML+='<small>Gælder i 10 minutter · Brud koster én frivillig slurk.</small>';\nif(k===6){bodytext.innerText='Vælg en makker, før I ser duellen.';actions.innerHTML=btn('Vi er klar','revealDuel()');window.revealDuel=()=>{if(!demo&&parent!==window)parent.postMessage({fest27:6,task,voiceOnly:true},'*');bodytext.innerText=task;actions.innerHTML=btn('Færdig','finish()');clickFx()}}\nif(k===1)actions.innerHTML=btn('Start 30 sek.','countdown(this)')+' '+actions.innerHTML;\ntick();if(!demo)expiry=setTimeout(finish,[25000,90000,30000,150000,20000,24000,150000,60000][k])}\nfunction countdown(b){b.outerHTML='<strong id=\"timer\" data-end=\"'+(Date.now()+30000)+'\">00:30</strong>';let id=seq;setTimeout(()=>{if(seq===id){clickFx();note('Tiden er gået!')}},30000)}\ntests.innerHTML=activeIds.map(i=>btn(rows[i][0]+' '+rows[i][1],'start('+i+')')).join('');\nif([3,8].includes(s.pending?.[0])){delete s.pending;delete s.next;save()}\nspark(65);if(s.round&&left(s.next)){busy=true;slots(true)}else{finish();if(s.pending)show(...s.pending)}setInterval(tick,250);\n</script></html>\n";
const defaults={name:'Festknappen',minutes:5,chance:15,level:70,delay:5,startup:2,folder:'media-source://media_source/local/festfilm/',lang:'da-DK'};
const films=['Faellesskaal','Udfordring','Festpolitiet',null,'Den-nye-lov','Spaakuglen','Duellen','Jackpot'];
const durations=[5,6,8,0,7,8,6,10];
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number(v)||0));
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const valid=(s,domain)=>typeof s==='string'&&s.startsWith(domain+'.')&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(s)&&s!==domain+'.all';
const controls=[
 ['Spillet','Giv knappen et navn. Kortet virker også uden enheder.',['name','Festens navn'],['host_pin','Værtskode (4 cifre)','pin'],['minutes','Pause i minutter',1,60],['chance','Jackpotchance i procent',0,100],['sound','Lyde på skærmen','bool']],
 ['Belysning','Vælg gruppe A og eventuelt B til dueller. Et valgt lysscript har forrang.',['a','Gruppe A','light',true],['b','Gruppe B','light',true],['level','Lysstyrke i procent',5,100],['effekt','Brug eksisterende lysscript','script'],['test','Test lys','button']],
 ['TV og lyd','Vælg kun de funktioner, du bruger. Et TV-script overtager hele denne del.',['tv','Eksisterende TV-script','script'],['screen','Videoafspiller','media_player'],['video','Brug MP4-klip fra mediemappen','bool'],['folder','Mappe til video'],['startup','Opstartstid i sekunder',0,10],['speaker','Højttaler til oplæsning','media_player'],['voice','Tekst til tale','tts'],['lang','Sprog til oplæsning'],['music','Musik, der skal på pause','media_player'],['delay','Genoptag efter antal sekunder',0,30],['say','Test oplæsning','button'],['film','Test film med musikpause','button']],
 ['Google Cast','Gem først kortet. Vælg derefter en Cast-skærm og stierne til det gemte dashboard. Kræver HTTPS og administratorrettigheder.',['hub','Skærm til spillet','media_player'],['dashboard','Dashboardsti'],['view','Visningssti'],['cast','Vis gemt dashboard','button']]
];
function call(h,d,s,data){return h.callService(d,s,data)}
function script(h,id,i,text){return call(h,'script','turn_on',{entity_id:id,variables:{udfald:i,tekst:text}})}
async function lights(h,c,i,test=false){
 if(valid(c.effekt,'script'))return script(h,c.effekt,i,'');
 const ids=[...new Set([...(c.a||[]),...(c.b||[])])].filter(id=>valid(id,'light')&&['on','off'].includes(h.states[id]?.state)&&(i!==9||h.states[id].state==='on'));
 if(!ids.length){if(test)throw Error('Vælg en tilgængelig lampe.');return}
 const scene='festknappen_'+Math.random().toString(36).slice(2);
 await call(h,'scene','create',{scene_id:scene,snapshot_entities:ids});
 const gold=[255,167,47],red=[249,32,36],blue=[29,80,252],violet=[165,41,251];
 const colors=[gold,violet,red,blue,[255,128,26],violet,red,gold,null,gold,gold];
 try{
  const steps=test?1:({2:4,5:4,10:3}[i]||1);
  for(let n=0;n<steps;n++){
   const outcomes=await Promise.allSettled(ids.map(async(id,j)=>{
    const attr=h.states[id]?.attributes||{}, modes=attr.supported_color_modes||[];
    let rgb=colors[i],pct=clamp(c.level,5,100);
    if(i===2||i===6)rgb=((c.b||[]).includes(id)!==Boolean(n%2))?blue:red;
    if(i===10&&j>Math.floor(n*ids.length/3)&&n<2)return;
    if(i===5&&n%2)pct=Math.ceil(pct/2);
    const data={entity_id:id};
    if(modes.some(x=>x!=='onoff'&&x!=='unknown'))data.brightness_pct=i===9?Math.min(25,Math.ceil((attr.brightness||255)/2.55)):pct;
    if(i!==9&&modes.some(x=>['hs','xy','rgb','rgbw','rgbww'].includes(x)))data.rgb_color=rgb;
    else if(i!==9&&modes.includes('color_temp')&&attr.min_color_temp_kelvin&&attr.max_color_temp_kelvin)data.color_temp_kelvin=rgb===blue?attr.max_color_temp_kelvin:attr.min_color_temp_kelvin;
    await call(h,'light','turn_on',data)
   }));
   if(outcomes.some(x=>x.status==='rejected'))throw Error('En lampe svarede ikke.');
   await delay(test?3000:({2:1650,5:2100,9:3600,10:520}[i]||6000))
  }
 }finally{
  await call(h,'scene','turn_on',{entity_id:'scene.'+scene});
  if(h.services?.scene?.delete)await call(h,'scene','delete',{entity_id:'scene.'+scene})
 }
}
async function speak(h,c,text){
 if(!valid(c.voice,'tts')||!valid(c.speaker,'media_player'))throw Error('Vælg stemme og højttaler.');
 await call(h,'tts','speak',{entity_id:c.voice,media_player_entity_id:c.speaker,language:c.lang||'da-DK',message:text.replace(' • ','. Bøden er ')})
}
async function media(h,c,i,text,test=false){
 if(valid(c.tv,'script'))return script(h,c.tv,i,text);
 const video=c.video&&valid(c.screen,'media_player'),say=c.voice&&c.speaker;
 if(!video&&!say){if(test)throw Error('Vælg video eller oplæsning.');return}
 if(test&&!video)throw Error('Vælg en afspiller og aktivér MP4-klip.');
 const m=c.music,state=h.states[m],source=state?.attributes.source;
 const playing=video&&valid(m,'media_player')&&state?.state==='playing';
 if(playing)await call(h,'media_player','media_pause',{entity_id:m});
 try{
  if(video){
   const path=(c.folder||defaults.folder).replace(/\/+$/,'')+'/'+films[i]+'.mp4';
   const before=h.states[c.screen]?.last_changed,begin=Date.now();
   await call(h,'media_player','play_media',{entity_id:c.screen,media_content_id:path,media_content_type:'video/mp4'});
   const length=durations[i]*1000;
   let end=begin+length+clamp(c.startup,0,10)*1000,started=0;
   while(Date.now()<end){
    let st=h.states[c.screen];
    if(!started&&st?.state==='playing'&&st.last_changed!==before&&Date.now()-begin<4500){started=Date.now();end=started+length+1000}
    if(started&&Date.now()-started>length-900&&['idle','on','off','paused'].includes(st?.state))break;
    await delay(200)
   }
  }
  if(say){const speech=speak(h,c,text).catch(e=>e);if(playing)await delay(clamp(c.delay,0,30)*1000);else {const err=await speech;if(err)throw err}if(playing)speech.then(e=>{if(e)console.warn(e)})}
  else if(playing)await delay(clamp(c.delay,0,30)*1000)
 }finally{
  const now=h.states[m]?.attributes.source;
  if(playing&&(!source||!now||now===source))await call(h,'media_player','media_play',{entity_id:m})
 }
}
class FestEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 setConfig(c){const same=JSON.stringify(this.config)===JSON.stringify(c);this.config={...c};if(!same)this.render()}
 set hass(h){const first=!this.h;this.h=h;if(first)this.render()}
 change(key,v){this.config={...this.config,[key]:v};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this.config},bubbles:true,composed:true}))}
 render(){
  if(!this.h||!this.config)return;
  const root=this.shadowRoot,c={...defaults,sound:true,...this.config},states=this.h.states;
  root.innerHTML='<style>:host{display:block;color:var(--primary-text-color,#20232b);font:15px system-ui}details{border:1px solid var(--divider-color,#d7dce1);margin:10px 0;border-radius:14px;padding:14px}summary{cursor:pointer;font-size:17px;font-weight:650}p{opacity:.8;line-height:1.45}label{display:block;margin:12px 0}select,input:not([type=checkbox]){width:100%;margin-top:5px;border:1px solid #9998;border-radius:8px;padding:10px;background:var(--card-background-color,white);color:inherit;font:inherit;box-sizing:border-box}button{padding:10px;border:0;border-radius:9px;background:#78152b;color:white;cursor:pointer;margin:4px}small{display:block;max-height:200px;overflow:auto}small label{margin:5px 0;font-size:14px}input{accent-color:#a71935}output{display:block;margin:6px}</style>';
  for(const [name,help,...fields] of controls){
   const d=document.createElement('details');d.open=name==='Spillet';d.innerHTML='<summary>'+name+'</summary><p>'+help+'</p>';root.append(d)
   for(const [key,title,kind,max] of fields){
    const l=document.createElement('label');l.textContent=title;d.append(l);
    if(kind==='pin'){
     const input=document.createElement('input'),help=document.createElement('small');
     input.type='password';input.inputMode='numeric';input.autocomplete='new-password';input.maxLength=4;
     input.placeholder='Tomt felt skjuler Vært';input.pattern='[0-9]{4}';
     input.value=String(c[key]??'');l.append(input);d.append(help);
     const update=()=>{
      const v=input.value;
      help.textContent=v&&!/^[0-9]{4}$/.test(v)?'Indtast præcis fire cifre. Ellers skjules Vært.':'Tom kode skjuler Vært på festskærmen. Brug en unik festkode. Den gemmes læsbart i dashboardet.';
     };
     input.oninput=()=>{input.value=input.value.replace(/[^0-9]/g,'');update();this.change(key,input.value)};
     update();continue
    }
    if(kind==='button'){
     const b=document.createElement('button'),o=document.createElement('output');b.type='button';b.textContent=title;l.replaceWith(b,o)
     b.onclick=async()=>{b.disabled=true;o.textContent='Sender …';try{
      const opt={...defaults,...this.config},h=this.h;
      if(key==='test')await lights(h,opt,0,true);
      if(key==='say')await speak(h,opt,'Festknappen er klar.');
      if(key==='film')await media(h,opt,2,'Festpolitiet er klar.',true);
      if(key==='cast'){if(!opt.hub||!opt.dashboard||!opt.view)throw Error('Vælg skærm og begge stier.');await call(h,'cast','show_lovelace_view',{entity_id:opt.hub,dashboard_path:opt.dashboard,view_path:opt.view})}
      o.textContent='Kald sendt. Kontrollér enheden.'
     }catch(e){o.textContent=e.message||String(e)}finally{b.disabled=false}};continue
    }
    const ids=Object.keys(states).filter(id=>valid(id,kind)).sort();
    const text=id=>(states[id]?.attributes.friendly_name||id)+' · '+id;
    if(kind==='light'){
     const list=document.createElement('small');d.append(list);
     const search=document.createElement('input');search.placeholder='Søg efter lampe';l.append(search);
     search.oninput=()=>{for(const r of list.children)r.style.display=r.textContent.toLowerCase().includes(search.value.toLowerCase())?'':'none'};
     for(const id of new Set([...ids,...(c[key]||[])])){
      const row=document.createElement('label'),x=document.createElement('input');x.type='checkbox';x.checked=(c[key]||[]).includes(id);row.append(x,document.createTextNode(text(id)));list.append(row);
      x.onchange=()=>{const other=key==='a'?'b':'a';this.config[other]=(this.config[other]||[]).filter(v=>v!==id);const arr=(this.config[key]||[]).filter(v=>v!==id);this.change(key,x.checked?[...arr,id]:arr);for(const q of root.querySelectorAll('input[type=checkbox]'))if(q!==x&&q.dataset.id===id)q.checked=false};x.dataset.id=id
     }
     if(!ids.length)list.textContent='Ingen lamper fundet';continue
    }
    const pick=typeof kind==='string'&&kind!=='bool',el=document.createElement(pick?'select':'input');l.append(el);
    if(pick){el.add(new Option('Ikke valgt',''));for(const id of new Set([...ids,...(c[key]?[c[key]]:[])]))el.add(new Option(text(id),id))}
    if(kind==='bool'){el.type='checkbox';el.checked=!!c[key]}
    else {if(typeof kind==='number'){el.type='number';el.min=kind;el.max=max}el.value=c[key]??''}
    el.onchange=()=>{let v=kind==='bool'?el.checked:typeof kind==='number'?Math.round(clamp(el.value,kind,max)):el.value.trim();if(typeof v==='number')el.value=v;this.change(key,v)}
   }
  }
 }
}

class Festknappen extends HTMLElement {
 static getConfigElement(){return document.createElement('festknappen-editor')}
 static getStubConfig(){return {...defaults,sound:true}}
 getCardSize(){return 9}
 setConfig(cfg){this.cfg={...defaults,...cfg};this.draw()}
 set hass(h){this.h=h}
 connectedCallback(){this.draw();window.addEventListener('message',this.result)}
 disconnectedCallback(){window.removeEventListener('message',this.result)}
 draw(){
  if(!this.isConnected||!this.cfg)return;
  const c=this.cfg;
  if(!this.f){
   this.f=document.createElement('iframe');this.f.title='Festknappen';this.f.allowFullscreen=true;
   this.f.style='width:100%;height:calc(100dvh - 60px);min-height:320px;border:0;display:block';
   this.append(this.f)
  }
  const doc=game.replace('✦ FESTKNAPPEN',()=> '✦ '+safe((c.name||defaults.name).slice(0,30)))
   .replace('const hostPin=null;',()=> 'const hostPin='+JSON.stringify(/^[0-9]{4}$/.test(String(c.host_pin??''))?String(c.host_pin):this.preview?null:'')+';')
   .replace('pauseSec=300','pauseSec='+Math.round(clamp(c.minutes,1,60)*60))
   .replace('jackpotChance=0.15','jackpotChance='+clamp(c.chance,0,100)/100)
   .replace('id="sound" type="checkbox" checked','id="sound" type="checkbox"'+(c.sound===false?'':' checked'))
   .replaceAll('localStorage.festknappenV7',this.preview?'window.festPreview':'localStorage.festknappenV7');
  if(this.lastDoc!==doc){this.lastDoc=doc;this.f.srcdoc=doc}
 }
 result=e=>{
  if(!this.f||this.preview||!this.h||e.source!==this.f.contentWindow)return;
  const i=e.data?.fest27,t=e.data?.task;
  if(!Number.isInteger(i)||i<0||i===3||i===8||i>10||typeof t!=='string')return;
  const c=this.cfg,card=this;
  const h={get states(){return card.h.states},get services(){return card.h.services},callService:(...args)=>card.h.callService(...args)};
  const fail=err=>{console.warn('Festknappen',err);this.f.contentWindow?.note?.('Tjek enheden i Home Assistant')};
  if(!e.data.voiceOnly)this.queue=(this.queue||Promise.resolve()).then(()=>lights(h,c,i)).catch(fail);
  if(i<=7&&t&&(i!==6||e.data.voiceOnly)&&!this.playing){
   this.playing=true;media(h,c,i,t).catch(fail).finally(()=>this.playing=false)
  }
 }
}
if(!customElements.get('festknappen-editor'))customElements.define('festknappen-editor',FestEditor);
if(!customElements.get('festknappen-card'))customElements.define('festknappen-card',Festknappen);
window.customCards=window.customCards||[];
if(!window.customCards.some(x=>x.type==='festknappen-card'))window.customCards.push({type:'festknappen-card',name:'Festknappen',description:'Syv festspil med valgfrit lys, video og oplæsning.',preview:true});
