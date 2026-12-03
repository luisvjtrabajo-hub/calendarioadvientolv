'use strict';
// PERSONALIZA AQUÍ: usa rutas relativas, enlaces HTTPS o archivos data:.
// Los campos vacíos muestran un aviso de preparación en la vista de prueba.
const personal = {
 photo2:'assets/recuerdo-tacna.jpg', song5:'assets/cancion-dia-05.mp3', audio6:'assets/nota-dia-06.wav', photo7:'assets/recuerdo-dia-07.jpg', memory9:'', video10:'assets/cartagena-dia-10.mp4',
 hidden14:'assets/recuerdo-dia-14.jpg', hiddenMessage:"Me encanta esta foto de los cuatro. Uno de mis planes favoritos es así de sencillo: salir contigo y con los niños, y volver con otra foto para guardar. Te amo, mi bella.",
 puzzle17:'', gallery19:[], kids21:'assets/recuerdo-familiar-dia-21.jpg', video22:'', clue23:'', final24:'',
 quizQuestions:['¿Dónde fue nuestra primera cita?','¿Qué momento juntos recuerdas con más cariño?','¿Cuál es nuestra canción especial?']
};
const gifts=[["💌","De Tacna a nosotros","Mi amor,\n\nSi pudiera volver por un momento a ese primer encuentro en Tacna, me gustaría hablarle al chileno que por fin tenía delante a la peruana con la que llevaba tanto tiempo conversando. Le diría bajito: «Disfruta este momento. Todavía no sabes todo lo que van a vivir juntos».\n\nDespués de conocernos en Tacna, vino nuestro viaje a Arequipa. Tiempo más tarde tú viajaste a Chile para conocer Santiago, y luego me tocó a mí ir a Lima. Cuando pienso en esos viajes, lo que más recuerdo son las ganas que teníamos de volver a vernos. Desde Lima, ya no nos separamos más.\n\nHoy han pasado más de diez años. Te miro con nuestra hija y nuestro pequeño y me cuesta creer que de aquellas primeras conversaciones haya nacido nuestra familia. Si pudiera mostrarle al de Tacna una sola imagen de lo que venía, le mostraría a los cuatro juntos, en un día cualquiera de nuestra vida. Esa sería mi foto favorita para llevarle.\n\nQuise que esta primera casita guardara nuestra historia porque, antes de darte las otras sorpresas, quería darte las gracias por animarte a conocerme aquel día y por todo lo que hemos construido desde entonces.\n\nTe amo. Si me tocara empezar de nuevo, volvería a Tacna a encontrarte."],["📸","Nuestros primeros momentos","Una fotografía de cuando comenzaba nuestra historia. Volvería a elegirte desde aquel primer momento.","photo2"],["🌹","Cinco cosas que amo de ti","Amor, hoy quiero decirte cinco cosas que admiro de ti y que quizás no te digo tanto como quisiera.\n\n1. **Tu sinceridad.** Me encanta que contigo siempre sé lo que piensas y lo que sientes. Puedo hablarte de frente y sé que tú también lo harás conmigo.\n2. **La mamá que eres.** Verte con nuestros hijos me hace admirarte todavía más. Qué suerte tienen de tenerte como mamá.\n3. **La esposa que eres.** De todo lo que empezó en Tacna, lo que más agradezco es poder compartir contigo la vida de todos los días.\n4. **La hija que eres.** Admiro el cariño con que quieres y cuidas a tu familia.\n5. **La amiga que eres.** Me encanta que quien tiene tu amistad tiene a alguien con quien de verdad puede contar.\n\nTe amo. Y cinco se me quedan cortas.","letter3"],["🎟️","Vale por un masaje de pies","Tú eliges cuándo. Yo pongo las manos.","voucher4"],["🎵","Una canción que nos hace recordar","","song5"],["🎙️","Una nota de voz para ti","","audio6"],["📸","Un momento más para recordar","","photo7"],["🎟️","Vale por un masaje de cuerpo completo","Una hora para relajarte. Tú eliges el día.","voucher8"],["🌙","Un recuerdo que nunca olvidaré","Amor, cada vez que me acuerdo del día en que nos conocimos en Tacna, me da risa pensar en la cara que pusiste cuando llegué atrasado. Con una sola mirada ya me quedó clarito el carácter que tenías, jajaja.\n\nY mira, hoy ese carácter tuyo es una de las cosas que más me encantan de ti. Te amo, mi bella."],["🎬","Por un año 2027 con muchos más viajes","","video10"],["🎟️","Vale por un día con tu mamá","Vayan al mall, almuercen donde les provoque y tómense su tiempo. Yo me quedo en casa con los niños.","voucher11"],["💌","Lo importante es seguir juntitos","Amor, el 2026 fue un año difícil. En estos últimos meses las cosas han empezado a mejorar, y eso me da esperanza. Aun en los días complicados, lo más importante para mí es que sigamos juntitos.\n\nConfío en que el próximo año será mucho mejor, de la mano de Dios y con nosotros siempre del mismo lado. Te amo."],["❤️","Volvería a elegirte","Mi bella, no me imagino la vida sin ti. Cuando pienso en todo lo que hemos vivido y en la familia que hemos formado, sé que a tu lado mi vida tiene sentido.\n\nSi me tocara elegir de nuevo con todo lo que sé hoy, te volvería a elegir a ti. Te amo."],["🔎","Una fotografía con un mensaje oculto","","hidden14"],["🍿","Vale por una peli en la habitación","Bien tarde, cuando los niños ya estén dormidos, yo salgo a comprar canchita y vemos una peli juntitos en la habitación.","voucher15"],["💌","Una carta sobre nuestro futuro","Mi bella esposa,\n\nSé que el 2027 será mucho mejor. Y eso no es todo: creo que cada año a tu lado será mejor que el anterior.\n\nMe imagino a nuestros hijos ya grandes y a nosotros dos viejitos, caminando uno al lado del otro por la orilla de la playa. Nos veo viajando mucho, conociendo lugares nuevos y haciendo planes para el próximo viaje incluso antes de volver del último.\n\nDe todo lo que me imagino, lo que más ilusión me hace es llegar a viejito contigo y seguir caminando sin soltarte la mano.\n\nTe amo, mi bella."],["🎟️","Vale por un masaje de cara y cabeza","Tú eliges cuándo. Yo me encargo de que tengas una hora para relajarte.","voucher17"],["🍰","Tu postre favorito","VALE POR TU POSTRE FAVORITO.\nElige lo que más te guste. Hoy quiero endulzarte el día."],["🎟️","Otro vale por un masaje de cuerpo completo","Sí, otra vez. Tú eliges el día y yo me encargo de que tengas una hora para relajarte.","voucher19"],["🎟️","Vale por una salida para ti","Sal con tu mamá o con tus amigas, a donde te provoque. Disfruta sin mirar el reloj. Yo me quedo en casa con los niños.","voucher20"],["💌","Para mamá, de tus hijos","Mamá,\n\nSabemos que a veces te damos dolores de cabeza, pero queremos que sepas que eres lo más importante en nuestras vidas. Gracias por ser como eres, por abrazarnos cuando lo necesitamos y por reírte con nosotros hasta por las cosas más chiquitas.\n\nNos encanta ser tus hijos. Te amamos infinitamente, mamá.\n\nTus hijos","kids21"],["🎁","Los regalos adelantados","Amor, tus regalos de Navidad ya te los di por adelantado. Así que nos toca borrarlos de la lista, jijiji."],["🎄","Ya casi es Navidad","Ya casi es Navidad, mi amor. Qué hermoso es poder pasarla en familia. Me hace feliz imaginar a los niños ilusionados y a todos juntos en casa, contigo a mi lado. Eso es lo que más ganas tengo de vivir esta Navidad."],["✦","Feliz Navidad, mi bella esposa","Mi amor, que el Niño Jesús nos dé todo el amor del mundo y proteja a nuestra familia. Que en nuestra casa nunca falten los abrazos, la paciencia para los días difíciles y la alegría de sentarnos juntos.\n\nEsta Navidad le doy gracias a Dios por ti y por la familia que hemos formado. Si puedo pedir algo para lo que viene, es que nos encuentre siempre cerquita, cuidándonos unos a otros.\n\nFeliz Navidad, mi bella esposa. Te amo."]];

const voucherDays={voucher4:[3,'30 minutos'],voucher8:[7,'1 hora'],voucher11:[10,'Todo el día'],voucher15:[14,'Función de trasnoche'],voucher17:[16,'1 hora'],voucher19:[18,'1 hora'],voucher20:[19,'Un día para ti']};

function showExtra(key){
 const box=document.getElementById('giftExtra');box.replaceChildren();if(!key)return;
 const add=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;box.append(e);return e};
 const note=txt=>add('div',txt,'extra-note');
 const media=(tag,url)=>{const e=add(tag);e.src=url;if(tag==='img')e.alt='Recuerdo especial de nuestra historia';else{e.controls=true;e.preload='metadata';if(tag==='video')e.playsInline=true;}e.addEventListener('error',()=>{e.remove();note('No se pudo cargar el archivo personal. Revisa su ruta.');});return e;};
 const val=personal[key];
 if(key==='song5'&&val==='assets/cancion-dia-05.mp3'){
  const player=add('div','','song-player');
  const disc=document.createElement('div');disc.className='song-disc';disc.setAttribute('aria-hidden','true');disc.textContent='♪';
  const track=document.createElement('p');track.className='song-track';track.textContent='Mi persona favorita';
  const artist=document.createElement('p');artist.className='song-artist';artist.textContent='Río Roma · fragmento';
  const recording=media('audio',val);recording.setAttribute('aria-label','Escuchar fragmento de Mi persona favorita');
  player.append(disc,track,artist,recording);
  return;
 }
 if(key==='audio6'&&val){
  const player=add('div','','voice-player');
  const recording=document.createElement('audio');recording.preload='metadata';
  const toggle=document.createElement('button');toggle.type='button';toggle.className='gold';toggle.textContent='Escuchar';
  const status=document.createElement('p');status.className='voice-status';status.setAttribute('role','status');
  const wave=document.createElement('div');wave.className='voice-wave';wave.setAttribute('aria-hidden','true');
  for(const height of [12,22,15,29,38,27,19,32,23,14,20]){const bar=document.createElement('i');bar.style.height=height+'px';wave.append(bar);}
  const update=()=>{const playing=!recording.paused&&!recording.ended;toggle.textContent=playing?'Pausar':'Escuchar';player.classList.toggle('playing',playing);};
  ['playing','pause','ended'].forEach(event=>recording.addEventListener(event,update));
  recording.addEventListener('error',()=>{status.textContent='No se pudo cargar la nota de voz.';toggle.disabled=true;update();});
  toggle.addEventListener('click',async()=>{
   if(!recording.paused&&!recording.ended){recording.pause();return;}
   status.textContent='';
   try{await recording.play();}
   catch(error){if(error.name!=='AbortError')status.textContent='No se pudo reproducir la nota de voz.';}
   update();
  });
  player.append(wave,toggle,status,recording);recording.src=val;
  return;
 }
 if(Object.hasOwn(voucherDays,key)){
  const [giftIndex,time]=voucherDays[key];
  const ticket=add('div','',(key==='voucher11'||key==='voucher20')?'massage-voucher outing-voucher':key==='voucher15'?'massage-voucher cinema-voucher':'massage-voucher');
  const stamp=document.createElement('p');stamp.className='voucher-stamp';stamp.textContent=key==='voucher15'?'ENTRADA PARA DOS':'VÁLIDO POR';
  const duration=document.createElement('p');duration.className='voucher-duration';duration.textContent=time;
  const detail=document.createElement('p');detail.className='voucher-detail';detail.textContent=gifts[giftIndex][2];
  ticket.append(stamp,duration,detail);
  return;
 }
 if(key==='letter3'){
  const [intro,reasons,signoff]=gifts[2][2].split('\n\n');
  const paper=add('section','','reasons-letter');
  const paragraph=(text,cls)=>{const p=document.createElement('p');p.textContent=text;p.className=cls;paper.append(p);};
  paragraph(intro,'reasons-intro');
  const list=document.createElement('ol');
  for(const reason of reasons.split('\n')){
   const [,heading,body]=reason.match(/^\d+\. \*\*(.+?)\*\*\s+(.+)$/);
   const item=document.createElement('li'), strong=document.createElement('strong');
   strong.textContent=heading;item.append(strong,' '+body);list.append(item);
  }
  paper.append(list);paragraph(signoff,'reasons-signoff');
  return;
 }
 if(key==='video10'&&val){
  const film=add('figure','','cartagena-film'),video=document.createElement('video'),caption=document.createElement('figcaption');
  video.controls=true;video.playsInline=true;video.preload='metadata';video.width=1280;video.height=720;
  video.setAttribute('aria-label','Video del viaje a Cartagena');video.poster='assets/cartagena-dia-10.jpg';
  video.addEventListener('error',()=>{caption.textContent='No se pudo cargar el video. Vuelve a intentarlo.';});
  caption.textContent='Un recuerdo de nuestro viaje a Cartagena';
  film.append(video,caption);video.src=val;
  return;
 }
 if(key==='kids21'&&val){
  const figure=add('figure','','tacna-print recuerdo-print kids-print'),img=document.createElement('img');
  img.src=val;img.alt='Dos hermanos disfrazados y tomados de la mano';img.width=1440;img.height=1440;img.decoding='async';
  img.addEventListener('error',()=>{img.remove();note('No se pudo cargar la foto. Vuelve a intentarlo.');});
  figure.append(img);return;
 }
 if(key==='photo7'&&val){
  const figure=add('figure','','tacna-print recuerdo-print'),img=document.createElement('img'),caption=document.createElement('figcaption');
  img.src=val;img.alt='Los dos abrazados al sol';img.width=2048;img.height=1536;img.decoding='async';
  caption.textContent='Me gusta volver a este día y encontrarnos así, abrazados al sol';
  figure.append(img,caption);
  img.addEventListener('error',()=>{img.remove();note('No se pudo cargar la foto. Vuelve a intentarlo.');});
  return;
 }
 if(key==='photo2'&&val){
  const figure=add('figure','','tacna-print'),img=document.createElement('img'),caption=document.createElement('figcaption');
  img.src=val;img.alt='Los dos abrazados de noche en Tacna';img.width=719;img.height=1280;img.decoding='async';
  caption.textContent='Tacna, donde por fin nos conocimos';
  figure.append(img,caption);
  img.addEventListener('error',()=>{img.remove();note('No se pudo cargar la foto de Tacna. Vuelve a intentarlo.');});
  return;
 }
 if(key==='quiz'){personal.quizQuestions.forEach((q,i)=>{const label=add('label',q);const input=document.createElement('input');input.placeholder='Tu respuesta';input.setAttribute('aria-label',q);label.append(input)});const b=add('button','Terminar el juego','mini-button');b.onclick=()=>{if([...box.querySelectorAll('input')].some(e=>!e.value.trim())){b.textContent='Completa las tres respuestas';return;}b.textContent='¡Ahora comparemos las respuestas juntos! ♡';};return;}
 if(key==='hidden14'){
  if(!val){note('Pendiente: agregar la fotografía personal.');return;}
  const frame=add('section','','hidden-photo-card');
  const button=document.createElement('button'),img=document.createElement('img'),label=document.createElement('span'),secret=document.createElement('p');
  button.type='button';button.className='hidden-photo-toggle';
  button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','hiddenPhotoMessage');
  img.src=val;img.alt='';img.width=2048;img.height=1536;img.decoding='async';
  img.addEventListener('error',()=>{img.remove();note('No se pudo cargar la foto. Vuelve a intentarlo.');});
  label.textContent='Toca la foto para revelar el mensaje';
  secret.id='hiddenPhotoMessage';secret.hidden=true;secret.textContent=personal.hiddenMessage;
  button.append(img,label);frame.append(button,secret);
  button.addEventListener('click',()=>{
   const reveal=secret.hidden;
   button.setAttribute('aria-expanded',String(reveal));secret.hidden=!reveal;
   label.textContent=reveal?'Ocultar el mensaje':'Toca la foto para revelar el mensaje';
   if(reveal)secret.scrollIntoView({block:'nearest',behavior:reduce()?'instant':'smooth'});
  });
  return;
 }
 if(key==='puzzle17'){if(!val){note('Pendiente: agregar la fotografía familiar para activar el rompecabezas.');return;}const grid=add('div','','puzzle');let tiles=[0,1,2,3,4,5,6,7,8];const status=add('div','Desliza las piezas tocando las que están junto al espacio vacío.','extra-note');const neighbors=i=>[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].filter(j=>j>=0&&j<9);let prev=-1;for(let k=0;k<60;k++){let i=tiles.indexOf(8),choices=neighbors(i).filter(j=>j!==prev),j=choices[Math.floor(Math.random()*choices.length)];[tiles[i],tiles[j]]=[tiles[j],tiles[i]];prev=i;}function draw(){grid.replaceChildren();tiles.forEach((t,i)=>{const b=document.createElement('button');b.className='tile'+(t===8?' empty':'');b.setAttribute('aria-label',t===8?'Espacio vacío':'Pieza '+(t+1));if(t!==8){b.style.backgroundImage='url('+JSON.stringify(val)+')';b.style.backgroundPosition=(t%3)*50+'% '+Math.floor(t/3)*50+'%';b.onclick=()=>{let j=tiles.indexOf(8);if(neighbors(j).includes(i)){[tiles[i],tiles[j]]=[tiles[j],tiles[i]];if(tiles.every((v,k)=>v===k)){grid.remove();status.textContent='¡Lo lograste, mi amor!';media('img',val);}else draw();}}}grid.append(b);});}draw();return;}
 if(key==='gallery19'){if(val.length)val.forEach(url=>media('img',url));else note('Pendiente: agregar las fotografías de la galería.');return;}
 if(!val){note('Pendiente de personalizar: '+({photo2:'fotografía de sus primeros momentos.',song5:'canción especial.',audio6:'grabación de voz.',photo7:'fotografía de un recuerdo.',memory9:'recuerdo real escrito.',video10:'video familiar.',kids21:'dedicatoria de sus hijos.',video22:'video romántico.',clue23:'pista real del regalo.',final24:'gran sorpresa final.'}[key]||'contenido personal.'));return;}
 if(key.startsWith('photo'))media('img',val);else if(key.startsWith('video'))media('video',val);else if(key==='audio6')media('audio',val);else if(key==='song5'){if(/\.(mp3|wav|ogg|m4a)(\?|$)/i.test(val)||val.startsWith('data:audio'))media('audio',val);else{let link=add('a','Escuchar nuestra canción','mini-button');link.href=val;link.target='_blank';link.rel='noopener noreferrer';}}else add('p',val);
}



import {createVillage} from './village-world.js?v=15';
const $=id=>document.getElementById(id),reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad=n=>String(n).padStart(2,'0');
const stage=$('pueblo'),cover=$('mundo'),hero=cover.querySelector('.hero'),flash=$('flash');
const dialog=$('overlay'),days=$('daysDialog'),indexBtn=$('dayIndex'),enterBtn=$('enter');
const state={inTown:false,transition:false,sound:false,seen:new Set(),focus:null,openDay:null};
let world, context;
try{const data=JSON.parse(localStorage.getItem('adviento-love-v1')||'[]');if(Array.isArray(data))state.seen=new Set(data.filter(n=>Number.isInteger(n)&&n>=1&&n<=24))}catch{}
const rng=(()=>{let i=330912;return ()=>((i=(1664525*i+1013904223)>>>0)/4294967296)})();
for(let i=0;i<32;i++){
 const f=document.createElement('i');f.style.cssText=`--x:${rng()*100}%;--a:${.18+rng()*.56};--s:${1+rng()*3}px;--d:${8+rng()*16}s;--t:-${rng()*22}s;--wind:${rng()*100-50}px`;
 hero.querySelector('.snow').append(f);
}
function stateView(){
 const n=state.seen.size;$('count').textContent=`${n} de 24 abiertas`;$('progress').value=n;world?.setSeen(state.seen);
 for(const b of $('dayButtons').children){const value=Number(b.dataset.day),done=state.seen.has(value);
   b.classList.toggle('opened',done);b.setAttribute('aria-label',`Día ${value}${done?', sorpresa descubierta':''}`);}
 try{localStorage.setItem('adviento-love-v1',JSON.stringify([...state.seen]))}catch{}
}
function chime(){
 if(!state.sound)return;
 try{
 const a=context||(context=new (window.AudioContext||window.webkitAudioContext)());a.resume().catch(()=>{});
 const t=a.currentTime;[523.25,659.25,783.99,1046.5].forEach((f,i)=>{
  const n=a.createOscillator(),g=a.createGain(),k=t+i*.086;n.type='sine';n.frequency.value=f;
  g.gain.setValueAtTime(.0001,k);g.gain.exponentialRampToValueAtTime(.063/(1+i*.26),k+.024);g.gain.exponentialRampToValueAtTime(.0001,k+.62);
  n.connect(g).connect(a.destination);n.start(k);n.stop(k+.65);
 });
 }catch{}
}
const ambience=$('ambience'),parchmentSound=$('parchmentSound');
let musicWanted=true, giftHasMedia=false;
try{musicWanted=localStorage.getItem('adviento-music-v1')!=='off'}catch{}
function musicControls(){
 const active=!ambience.paused&&musicWanted&&!giftHasMedia;
 state.sound=active;
 for(const id of ['sound','townSound'])$(id).setAttribute('aria-pressed',String(active));
 $('townSound').setAttribute('aria-label',active?'Pausar música':'Activar música');
 $('soundText').textContent=active?'Música activa':'Activar música';
 parchmentSound.hidden=active;
}
function syncMusic(fromButton=false){
 if(!musicWanted||giftHasMedia){ambience.pause();musicControls();return;}
 if(!ambience.paused&&!fromButton){musicControls();return;}
 ambience.play().then(()=>{
  // A gift can open while the audio starts loading.
  if(giftHasMedia||!musicWanted)ambience.pause();
  musicControls();
 }).catch(musicControls);
}
function setMusicFromButton(enabled){
 musicWanted=enabled;
 // Reproduce directamente desde el gesto, también en navegadores integrados.
 syncMusic(true);
 try{localStorage.setItem('adviento-music-v1',enabled?'on':'off')}catch{}
}
function toggleSound(){setMusicFromButton(ambience.paused)}
parchmentSound.addEventListener('click',()=>setMusicFromButton(true));
['playing','pause','error'].forEach(event=>ambience.addEventListener(event,musicControls));
['sound','townSound'].forEach(x=>$(x).addEventListener('click',toggleSound));
musicControls();
syncMusic();
function busy(active){state.transition=active;stage.dataset.busy=String(active)}
function coverTransition(){if(!reduce()){flash.classList.remove('crossing');void flash.offsetWidth;flash.classList.add('crossing')}}
const delay=t=>new Promise(resolve=>setTimeout(resolve,t));
async function enter(){
 if(state.transition||state.inTown)return;
 syncMusic();
 busy(true);hero.classList.add('departing');document.body.classList.add('village-open');chime();
 if(!reduce())await delay(320);
 try{if(!world)world=createVillage($('view'),$('markers'),openGift);
  state.inTown=true;
  stage.inert=false;stage.setAttribute('aria-hidden','false');cover.inert=true;cover.setAttribute('aria-hidden','true');
  stage.classList.add('in-town');coverTransition();
  const finish=world.enter();stateView();await finish;
  if(!state.inTown)return;
  busy(false);$('cover').focus({preventScroll:true});
 }catch(err){
  console.error('No se pudo cargar la escena del pueblo',err);returnHome();$('status').textContent='No se pudo abrir el pueblo. Vuelve a intentarlo.';
 }
}
function returnHome(){
 if(!state.inTown&&!state.transition)return;
 state.inTown=false;world?.leave();stage.classList.remove('in-town');stage.inert=true;stage.setAttribute('aria-hidden','true');cover.inert=false;cover.removeAttribute('aria-hidden');
 hero.classList.remove('departing');document.body.classList.remove('village-open');busy(false);
 enterBtn.focus({preventScroll:true});
}
const introScroll=$('introScroll');
enterBtn.addEventListener('click',()=>{
 if(state.transition||state.inTown||introScroll.open)return;
 setMusicFromButton(true);
 introScroll.showModal();
 introScroll.scrollTop=0;
});
$('closeScroll').addEventListener('click',()=>introScroll.close());
introScroll.addEventListener('click',e=>{if(e.target===introScroll)introScroll.close()});
introScroll.addEventListener('close',()=>{if(!state.transition&&!state.inTown)enterBtn.focus({preventScroll:true})});
$('enterTown').addEventListener('click',()=>{
 if(!introScroll.open)return;
 introScroll.close();
 enter();
});
$('cover').addEventListener('click',returnHome);
indexBtn.addEventListener('click',()=>{if(!state.transition)days.showModal()});
$('closeDays').addEventListener('click',()=>days.close());
days.addEventListener('click',e=>{if(e.target===days)days.close()});
for(let n=1;n<=24;n++){
 const b=document.createElement('button');b.type='button';b.dataset.day=n;b.textContent=pad(n);
 b.addEventListener('click',()=>{days.close();openGift(n,indexBtn)});$('dayButtons').append(b);
}
const envelope=$('envelopeIntro'),envelopeBtn=$('envelopeOpen'),letter=$('giftLetter');
const photoBox=$('photoBoxIntro'),photoBoxBtn=$('photoBoxOpen');
let envelopeTimer=0;
function readGift(n){state.seen.add(n);stateView()}
envelopeBtn.addEventListener('click',()=>{
 if(!dialog.open||envelope.hidden||envelopeBtn.disabled)return;
 envelopeBtn.disabled=true;
 const reveal=()=>{
  if(!dialog.open)return;
  envelope.hidden=true;letter.hidden=false;
  $('gift').classList.remove('sealed');
  letter.classList.add('paper-appear');
  dialog.setAttribute('aria-labelledby','giftTitle');
  dialog.scrollTop=0;
  $('giftTitle').focus({preventScroll:true});
  readGift(state.openDay);
 };
 if(reduce()){reveal();return}
 envelope.classList.add('unsealing');
 envelopeTimer=setTimeout(reveal,810);
});
photoBoxBtn.addEventListener('click',()=>{
 if(!dialog.open||photoBox.hidden||photoBoxBtn.disabled)return;
 photoBoxBtn.disabled=true;
 const reveal=()=>{
  if(!dialog.open)return;
  photoBox.hidden=true;letter.hidden=false;
  $('gift').classList.remove('sealed');
  letter.classList.add('paper-appear');
  dialog.setAttribute('aria-labelledby','giftTitle');
  dialog.scrollTop=0;
  $('giftTitle').focus({preventScroll:true});
  readGift(state.openDay);
 };
 if(reduce()){reveal();return}
 photoBox.classList.add('unwrapping');
 envelopeTimer=setTimeout(reveal,1080);
});
function showGift(n){
 const [icon,title,body,key]=gifts[n-1];
 $('day').textContent=`${n} de diciembre`;$('giftIcon').textContent=icon;
 $('giftTitle').textContent=title;$('giftText').textContent=((n===2&&personal.photo2)||n===3||Object.hasOwn(voucherDays,key))?'':body;showExtra(key);
 const future=n===16, sealed=n===1||future, boxed=(n===2&&Boolean(personal.photo2))||n===3, concealed=sealed||boxed;
 clearTimeout(envelopeTimer);envelopeBtn.disabled=false;photoBoxBtn.disabled=false;
 envelope.classList.remove('unsealing');photoBox.classList.remove('unwrapping');
 envelope.hidden=!sealed;photoBox.hidden=!boxed;letter.hidden=concealed;letter.classList.remove('paper-appear');
 $('gift').classList.toggle('sealed',concealed);
 $('gift').classList.toggle('tacna-gift',boxed&&n===2);
 $('gift').classList.toggle('reasons-gift',n===3);
 $('gift').classList.toggle('christmas-finale',n===24);
 photoBox.classList.toggle('letter-box',n===3);
 envelope.classList.toggle('future-envelope',future);
 if(sealed){
  $('envelopeDate').textContent=n+' de diciembre';
  $('envelopeHeading').textContent=future?'Para nuestro futuro':'Para ti, mi amor';
 }
 if(boxed){
  $('boxDate').textContent=`${n} de diciembre`;
  $('photoBoxHeading').textContent=n===3?'Para ti, mi amor':'Un recuerdo de Tacna';
 }
 dialog.setAttribute('aria-labelledby',sealed?'envelopeHeading':boxed?'photoBoxHeading':'giftTitle');
 if(!concealed)readGift(n);
 giftHasMedia=Boolean(dialog.querySelector('audio[src],video[src]'));
 if(giftHasMedia)syncMusic();
 dialog.showModal();dialog.scrollTop=0;
 if(sealed)envelopeBtn.focus({preventScroll:true});
 else if(boxed)photoBoxBtn.focus({preventScroll:true});
}
async function openGift(n,focus){
 if(state.transition||!world||dialog.open||!state.inTown)return;
 busy(true);state.focus=focus;state.openDay=n;
 if(await world.open(n)&&state.inTown){showGift(n);if(!giftHasMedia)chime()}
 else if(state.inTown){busy(false);state.openDay=null}
}
$('close').addEventListener('click',()=>dialog.close());$('back').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',async()=>{
 clearTimeout(envelopeTimer);
 dialog.querySelectorAll('audio,video').forEach(m=>m.pause());
 if(giftHasMedia){giftHasMedia=false;syncMusic();}
 await world?.close();
 if(!state.inTown)return;
 busy(false);
 (state.focus&&!state.focus.hidden?state.focus:indexBtn)?.focus({preventScroll:true});
 state.focus=null;state.openDay=null;
});
document.addEventListener('keydown',e=>{
 if(!state.inTown||state.transition||dialog.open||days.open)return;
 switch(e.key){case 'ArrowLeft':world.rotate(.25);e.preventDefault();break;
 case 'ArrowRight':world.rotate(-.25);e.preventDefault();break;
 case 'ArrowUp':world.advance(2.8);e.preventDefault();break;
 case 'ArrowDown':world.advance(-2.8);e.preventDefault();break;
 case 'Escape':returnHome();break;}
});
stateView();
enterBtn.disabled=false;
