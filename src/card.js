// Festknappen 1.0.0-beta.2 — the build embeds index.html here.
const game = __GAME__;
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
