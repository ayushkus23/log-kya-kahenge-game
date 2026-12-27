/* Gossip spreads through the fictional voxel mohalla. */
const townFinal=$('townFinal'),townRoutes=$('townRoutes'),townPins=$('townPins');
let gossipMode='study',townStage='nani',townTimer=0,spreadDots=[],townCount=0;
const familyStops=[
 {key:'mama',name:'MAMA JI',point:[56,59],icon:'☎️',portrait:0,tag:'SHOCKED',line:'Kya?! JEE chhod raha hai? Family group pe daalo!',hindi:'क्या?! जे ई ई छोड़ रहा है? फैमिली ग्रुप पे डालो!',path:[[80,37],[75,39],[74,44],[71,50],[67,55],[62,58],[56,59]]},
 {key:'bua',name:'BUA JI',point:[57,25],icon:'🏠',portrait:1,tag:'SHOCKED',line:'Hawww! Sharma Ji ko pata hai?',path:[[56,59],[58,49],[60,40],[59,31],[57,25]]},
 {key:'sharma',name:'SHARMA JI',point:[90,57],icon:'🏡',portrait:2,tag:'LAUGHING',line:'Mera beta toh AIR 1 hai!',path:[[56,59],[62,58],[67,55],[71,50],[75,40],[80,43],[87,49],[90,57]]},
 {key:'aunty',name:'MOHALLA AUNTY',point:[14,49],icon:'🏠',portrait:3,tag:'SHOCKED',line:'Arre ye toh breaking news hai!',path:[[56,59],[49,62],[43,68],[36,78],[28,83],[22,71],[18,61],[14,49]]},
 {key:'cousin',name:'COUSIN',point:[43,34],icon:'📱',portrait:4,tag:'LAUGHING',line:'Bro unlocked unemployment DLC 💀',path:[[56,59],[48,62],[44,67],[42,55],[43,44],[43,34]]},
 {key:'uncle',name:'CHAI WALE UNCLE',point:[60,83],icon:'☕',portrait:5,tag:'SHOCKED',line:'Ek chai aur bana. Badi khabar hai!',path:[[56,59],[49,62],[44,67],[48,73],[55,78],[60,83]]}
];
const mama=familyStops[0];
let pins=new Map();
familyStops.forEach(stop=>{
 const e=document.createElement('div');e.className='map-marker town-marker';e.hidden=true;e.innerHTML='<div class="pin">'+stop.icon+'</div><div class="pinlabel">'+stop.name+'</div>';e.style.left=stop.point[0]+'%';e.style.top=stop.point[1]+'%';townPins.appendChild(e);pins.set(stop.key,e);
});
const naniSide=document.querySelector('.nani-side');
const wallData=[
 {name:'Mummy',type:'mummy',line:'LOG KYA KAHENGE!',tag:'SHOCKED'},
 {name:'Nani Ji',type:'nani',line:'Hey Bhagwan!',tag:'SHOCKED'},
 ...familyStops.map(s=>({name:s.name,type:'sheet',portrait:s.portrait,line:s.line,tag:s.tag}))
];
wallData.forEach((s,i)=>{
 const card=document.createElement('article');card.className='reaction-tile '+s.type;card.style.setProperty('--delay',i*.10+'s');
 const face=document.createElement('div');face.className='tile-face';if(s.type==='sheet'){face.style.backgroundPosition=(s.portrait%3)*50+'% '+(Math.floor(s.portrait/3)*100)+'%'}
 const copy=document.createElement('div');copy.className='tile-copy';const meta=document.createElement('div');meta.className='tile-meta';const name=document.createElement('strong');name.textContent=s.name;const tag=document.createElement('span');tag.className=s.tag==='LAUGHING'?'laugh-tag':'';tag.textContent=s.tag;meta.append(name,tag);const line=document.createElement('p');line.textContent=s.line;copy.append(meta,line);card.append(face,copy);$('reactionWall').append(card)
});

const papaGossip={
 nani:{line:'Hey Bhagwan! Aaj kal ke bacche kitne khul ke baat karte hain! Mohalla kya kahega?',hindi:'हे भगवान! आज कल के बच्चे कितने खुल के बात करते हैं! मोहल्ला क्या कहेगा?'},
 mama:{line:'Arre! Sharma Ji ko pata chal gaya toh? Family group pe mat daalna…',hindi:'अरे! शर्मा जी को पता चल गया तो? फैमिली ग्रुप पे मत डालना…'},
 wall:['Hamari naak? Sharma Ji ko kya jawab dunga?','Hey Bhagwan! Mohalla kya kahega?','Arre, family group pe mat daalna!','Mujhe toh invitation se zyada gossip milta hai!','Mera beta bhi toh… arre, chhodo!','Inke ghar ki news mere paas pehle kaise aayi?','Bro is just being himself. Group mute kar.','Chai thandi ho gayi, gossip garam hai!']
};
function currentNani(){return gossipMode==='papa'?papaGossip.nani:{line:naniRoman,hindi:naniHindi}}
function mamaLine(){return gossipMode==='papa'?papaGossip.mama:mama}
function stopLine(s){return gossipMode==='papa'?papaGossip.wall[familyStops.indexOf(s)+2]:s.line}
function changeGossipMode(mode){
 gossipMode=mode;mapScene.dataset.mode=mode;
 const papaMode=mode==='papa';
 $('townHeadline').textContent=papaMode?'SOCIETY.EXE NEEDS AN UPDATE.':'AB SABKO PATA HAI.';
 $('townTagline').textContent=papaMode?'Beta toh wahi hai. Bas society ka software update pending hai.':'One confession. The entire mohalla is now a breaking news channel.';
 $('actualConfession').textContent=papaMode?'“Papa, I’m gay.”':'“Mummy, mujhse nahi hogi padhai.”';
 $('mutatedConfession').textContent=papaMode?'Ek normal baat ko breaking news bana diya!':'“Beta ne padhai se retirement le li!”';
 $('townBack').textContent=papaMode?'Back to Papa Ji':'Back to Mummy';
 $('mapBack').textContent=papaMode?'Back to Papa Ji':'Back to Mummy';
 $('naniBack').textContent=papaMode?'Back to Papa Ji':'Back to Mummy';
 $('townPapa').hidden=papaMode;
 const cards=$('reactionWall').children;cards[0].classList.toggle('papa-tile',papaMode);cards[0].querySelector('.tile-meta strong').textContent=papaMode?'PAPA JI':'MUMMY';
 wallData.forEach((w,i)=>{const c=cards[i];c.querySelector('.tile-copy p').textContent=papaMode?papaGossip.wall[i]:w.line;const tag=c.querySelector('.tile-meta span');tag.textContent=papaMode&&i===6?'SUPPORTIVE':w.tag;tag.classList.toggle('laugh-tag',w.tag==='LAUGHING');c.classList.toggle('supportive',papaMode&&i===6)});
 restoreNani();
}
function backFromGossip(){if(gossipMode==='papa')showPapaChoices();else showMumChoices()}

function restoreNani(){mapScene.classList.remove('mama-call');$('callPair').textContent=(gossipMode==='papa'?'Papa Ji':'Mummy')+' ↔ Nani Ji';$('callSpeaker').textContent='NANI JI • ON CALL';$('callLine').textContent=currentNani().line;$('naniReplay').textContent='Hear Nani Ji';$('naniNext').textContent='Forward gossip'}
function resetTown(){changeGossipMode('study');clearTimeout(townTimer);townStage='nani';townCount=0;townFinal.hidden=true;townFinal.classList.remove('show');townRoutes.replaceChildren();pins.forEach(p=>{p.hidden=true;p.classList.remove('arrived','incoming')});restoreNani();$('gossipIcon').classList.remove('branching');$('gossipIcon').querySelector('.gossip-bubble').textContent='GARAM KHABAR'}
function scheduleNaniForward(){townStage='nani';$('naniNext').textContent='Forward to Mama Ji';townTimer=mumAfter(()=>{if(townStage==='nani'&&mapScene.classList.contains('split'))sendToMama()},5700)}
function replayTownCall(){if(townStage==='mamaCall')speakFamily(mamaLine().line,mamaLine().hindi,'nani');else speakFamily(currentNani().line,currentNani().hindi,'nani')}
function setProgressTitle(title,caption,number,label){$('mapTitle').textContent=title;$('mapCaption').textContent=caption;$('timerNumber').textContent=number;$('mapTimerLabel').textContent=label}
function status(title,sub){$('trackStatus').textContent=title;$('trackSub').textContent=sub}
function pathModel(points){let lens=[],sum=0;for(let i=1;i<points.length;i++){sum+=Math.hypot((points[i][0]-points[i-1][0])*16/9,points[i][1]-points[i-1][1]);lens.push(sum)}return t=>{let d=Math.min(1,Math.max(0,t))*sum,prev=0;for(let i=0;i<lens.length;i++){if(d<=lens[i]){let f=(d-prev)/(lens[i]-prev);return [points[i][0]+(points[i+1][0]-points[i][0])*f,points[i][1]+(points[i+1][1]-points[i][1])*f]}prev=lens[i]}return points.at(-1)}}
function travel(stop,ms,onDone){
 const at=pathModel(stop.path);const dest=pins.get(stop.key);dest.hidden=false;dest.classList.add('incoming');
 const dots=[];for(let i=0;i<=20;i++){const el=document.createElement('i');el.className='route-dot town-dot';const p=at(i/20);el.style.left=p[0]+'%';el.style.top=p[1]+'%';townRoutes.append(el);dots.push(el)}
 let started=performance.now(),epoch=mumEpoch;const icon=$('gossipIcon');icon.classList.add('branching');icon.querySelector('.gossip-bubble').textContent='FORWARDED!';function step(now){if(epoch!==mumEpoch)return;let t=Math.min(1,(now-started)/ms);let p=at(t);icon.style.left=p[0]+'%';icon.style.top=p[1]+'%';dots.forEach((d,i)=>d.classList.toggle('done',i/20<=t));if(t<1){trackingFrame=requestAnimationFrame(step)}else{dest.classList.remove('incoming');dest.classList.add('arrived');onDone()}}trackingFrame=requestAnimationFrame(step)
}
function sendToMama(){if(townStage!=='nani')return;clearTimeout(townTimer);stopMummyAudio();townStage='toMama';mapScene.classList.remove('split');setProgressTitle('NANI JI FORWARDED THE GOSSIP!','Next stop: Mama Ji • Family WhatsApp network','2/8','INFORMED');status('Nani Ji → Mama Ji','“Isko toh bataana padega…”');travel(mama,5200,showMama)}
function showMama(){townStage='mamaCall';mapScene.classList.add('split','mama-call');$('callPair').textContent='Nani Ji ↔ Mama Ji';$('callSpeaker').textContent='MAMA JI • ON CALL';$('callLine').textContent=mamaLine().line;$('naniReplay').textContent='Hear Mama Ji';$('naniNext').textContent='Forward to mohalla';setProgressTitle('MAMA JI HAS ENTERED THE CHAT!','One phone call became the family group','3/8','INFORMED');status('Mama Ji is forwarding the news…','He has 47 unread family group messages.');mumAfter(()=>{if(townStage==='mamaCall')speakFamily(mamaLine().line,mamaLine().hindi,'nani')},600);townTimer=mumAfter(()=>{if(townStage==='mamaCall')spreadToTown()},5700)}
function spreadToTown(){if(townStage!=='mamaCall')return;clearTimeout(townTimer);townStage='spreading';stopMummyAudio();mapScene.classList.remove('split','mama-call');setProgressTitle('KHABAR VS. MOHALLA','Mama Ji is forwarding to everyone…','3/8','INFORMED');let i=1;function next(){if(i>=familyStops.length){mumAfter(finishTown,1100);return}const s=familyStops[i];status('Mama Ji → '+s.name,'Forwarding the original news with extra masala…');travel(s,2600,()=>{townCount=i+3;$('timerNumber').textContent=townCount+'/8';status(s.name+' KNOWS!',stopLine(s));i++;mumAfter(next,750)})}mumAfter(next,500)}
function finishTown(){townStage='final';mapScene.className='';townFinal.hidden=false;void townFinal.offsetWidth;townFinal.classList.add('show');stopMummyAudio()}
$('naniNext').addEventListener('click',()=>{if(townStage==='nani')sendToMama();else if(townStage==='mamaCall')spreadToTown()});$('townBack').addEventListener('click',backFromGossip);$('replayGossip').addEventListener('click',()=>{let mode=gossipMode;resetMummy();changeGossipMode(mode);startTracking()});
