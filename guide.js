(() => {
 const guide = document.querySelector('.tutorial');
 const get = selector => guide.querySelector(selector);
 const film = get('video'), box = get('.cinema'), slider = get('input');
 const chapters = [...guide.querySelectorAll('[data-time]')];
 const labels = {
  uk:{badge:'ВІДЕОГІД · 1:30',title:'Від ПК до першого IPA',info:'На прикладі Spotify Reincarnated. Екрани iPhone відтворено для демонстрації.',pc:'Підготовка ПК',ios:'Налаштування iPhone',vpn:'Підключення VPN',ipa:'Програма з каталогу',direct:'Відкрити MP4 ↗',fail:'Не вдалося відтворити відео.',play:'Відтворити',pause:'Пауза',mute:'Вимкнути звук',sound:'Увімкнути звук',speed:'Швидкість',seek:'Перемотування',full:'На весь екран',exit:'Вийти з повного екрана'},
  en:{badge:'VIDEO GUIDE · UKRAINIAN · 1:30',title:'From PC to your first IPA',info:'Featuring Spotify Reincarnated. The iPhone screens are recreated for this guide.',pc:'Prepare your PC',ios:'Set up your iPhone',vpn:'Connect the VPN',ipa:'Install from the catalog',direct:'Open MP4 ↗',fail:'Video playback failed.',play:'Play',pause:'Pause',mute:'Mute',sound:'Unmute',speed:'Playback speed',seek:'Seek',full:'Full screen',exit:'Exit full screen'},
  ru:{badge:'ВИДЕО НА УКРАИНСКОМ · 1:30',title:'От ПК до первого IPA',info:'На примере Spotify Reincarnated. Экраны iPhone воссозданы для демонстрации.',pc:'Подготовка ПК',ios:'Настройка iPhone',vpn:'Подключение VPN',ipa:'Установка из каталога',direct:'Открыть MP4 ↗',fail:'Не удалось воспроизвести видео.',play:'Воспроизвести',pause:'Пауза',mute:'Выключить звук',sound:'Включить звук',speed:'Скорость',seek:'Перемотка',full:'На весь экран',exit:'Выйти из полного экрана'}
 };
 const paths = {
  play:'M6 3v18l15-9Z',pause:'M5 4h5v16H5zm9 0h5v16h-5Z',
  mute:'M2 9h4l6-5v16l-6-5H2z M15 8q4 4 0 8l-1-1q3-3 0-6z M18 5q7 7 0 14l-1.5-1.5q5.5-5.5 0-11z',
  sound:'M2 9h4l6-5v16l-6-5H2z M15 8l3 3 3-3 1 1-3 3 3 3-1 1-3-3-3 3-1-1 3-3-3-3Z'
 };
 function render(){
  const t=labels[document.documentElement.lang] || labels.uk;
  film.setAttribute('aria-label',t.title);
  guide.querySelectorAll('[data-copy]').forEach(el=>el.textContent=t[el.dataset.copy]);
  get('.bigplay').hidden=!film.paused || !!film.error;
  get('.play').dataset.label=film.paused?'play':'pause';
  get('.audio').dataset.label=film.muted?'sound':'mute';
  get('.expand').dataset.label=document.fullscreenElement===box?'exit':'full';
  for(const el of [get('.play'),get('.audio')]){
   el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[el.dataset.label]+'"/></svg>';
  }
  guide.querySelectorAll('[data-label]').forEach(el=>{
   el.title=t[el.dataset.label]+(el.classList.contains('speed')?' '+el.textContent:'');
   el.setAttribute('aria-label',el.title);
  });
 }
 const stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 function update(){
  const duration=Number.isFinite(film.duration)?film.duration:90;
  const pos=film.currentTime;
  slider.max=duration;
  slider.value=pos;
  slider.style.setProperty('--played',100*pos/duration+'%');
  slider.setAttribute('aria-valuetext',stamp(pos));
  get('output').textContent=stamp(pos)+' / '+stamp(duration);
  chapters.forEach((el,i)=>el.setAttribute('aria-current',String(pos>=+el.dataset.time && (!chapters[i+1] || pos<+chapters[i+1].dataset.time))));
 }
 function fallback(){
  film.controls=true;
  get('.transport').hidden=get('.bigplay').hidden=true;
  get('.failure').hidden=false;
 }
 function play(){film.play().catch(e=>{if(e.name!=='AbortError')fallback()})}
 function toggle(){if(film.paused)play();else film.pause()}
 get('.play').onclick=get('.bigplay').onclick=toggle;
 film.onclick=()=>{if(!film.controls)toggle()};
 get('.audio').onclick=()=>film.muted=!film.muted;
 get('.speed').onclick=e=>{
  const rates=[1,1.25,1.5,2,0.75];
  film.playbackRate=rates[(rates.indexOf(film.playbackRate)+1)%rates.length];
  e.currentTarget.textContent=film.playbackRate+'×';
  render();
 };
 const full=get('.expand');
 full.hidden=!(document.fullscreenEnabled && box.requestFullscreen || film.webkitEnterFullscreen);
 full.onclick=async()=>{
  try{
   if(document.fullscreenElement===box)await document.exitFullscreen();
   else if(document.fullscreenEnabled && box.requestFullscreen)await box.requestFullscreen();
   else film.webkitEnterFullscreen();
  }catch{if(film.webkitEnterFullscreen)film.webkitEnterFullscreen()}
 };
 slider.oninput=()=>{film.currentTime=+slider.value;update()};
 for(const button of chapters)button.onclick=()=>{
  film.currentTime=+button.dataset.time;
  play();
  if(matchMedia('(max-width:880px)').matches)box.scrollIntoView({block:'center'});
 };
 film.addEventListener('error',fallback);
 for(const name of ['play','pause','volumechange','ended'])film.addEventListener(name,render);
 for(const name of ['timeupdate','loadedmetadata','seeked'])film.addEventListener(name,update);
 document.addEventListener('fullscreenchange',render);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const sample=document.querySelector('#sample');
 new MutationObserver(()=>document.querySelector('#app-mark').src=sample.src).observe(sample,{attributes:true,attributeFilter:['src']});
 render();
 update();
 if(!film.error){
  film.controls=false;
  get('.transport').hidden=get('.chapters').hidden=false;
 }else fallback();
})();
