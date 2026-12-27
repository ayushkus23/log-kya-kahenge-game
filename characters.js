// Jump between relatives without resetting the playthrough, wallet or audio settings.
const relativeDestinations={
 dada:{label:'Dada Ji',x:73,y:74,w:13.1,h:32,pose:'arrived',panel:choicePanel},
 mummy:{label:'Mummy',x:43,y:67,w:11.7,h:29,pose:'mum-arrived',panel:mummyChoices},
 papa:{label:'Papa Ji',x:30,y:76,w:12.7,h:32,pose:'papa-arrived',panel:papaChoices}
};
let selectedRelative='dada';
function setCharacterNav(key){selectedRelative=key;document.querySelectorAll('[data-relative]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.relative===key)))}
function switchCharacter(key){
 const dest=relativeDestinations[key];if(!dest)return;
 const world=walker.parentElement,style=getComputedStyle(walker),w=world.clientWidth||1,h=world.clientHeight||1;
 const previous=relativeDestinations[selectedRelative];
 const num=(prop,dim,fallback)=>{const n=parseFloat(style[prop]);return Number.isFinite(n)?n/dim*100:fallback};
 const from={x:num('left',w,previous.x),y:num('top',h,previous.y),w:num('width',w,previous.w),h:num('height',h,previous.h)};
 resetMummy();clearSceneTimers();stopVoice();living.classList.remove('closeup','talking','affection','laughing','papa-close','papa-dada','papa-mummy','mummy-close');
 choicePanel.classList.remove('visible');replyPanel.classList.remove('visible');mummyChoices.classList.remove('visible');mummyReply.classList.remove('visible');papaChoices.classList.remove('visible');papaReply.classList.remove('visible');
 $('rewardToast').hidden=true;setCharacterNav(key);$('loc').textContent=dest.label;
 const same=Math.abs(from.x-dest.x)<1.5;
 function arrive(){walker.className='player '+dest.pose;sceneStatus.hidden=true;dest.panel.classList.add('visible')}
 if(same){arrive();return}
 const duration=Math.min(3200,Math.max(900,Math.abs(from.x-dest.x)*65));
 for(const prop of ['x','y','w','h']){walker.style.setProperty('--from-'+prop,from[prop]+'%');walker.style.setProperty('--to-'+prop,dest[prop]+'%')}
 walker.style.setProperty('--walk-time',duration+'ms');walker.style.setProperty('--walk-direction',dest.x<from.x?'-1':'1');
 walker.className='player';void walker.offsetWidth;walker.className='player nav-walk';
 sceneStatus.hidden=false;sceneStatus.textContent='Walking to '+dest.label+'…';mumAfter(arrive,duration);
}
document.querySelectorAll('[data-relative]').forEach(b=>b.addEventListener('click',()=>switchCharacter(b.dataset.relative)));
