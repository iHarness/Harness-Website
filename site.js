const one = selector => document.querySelector(selector);
const every = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const files = ["Harness","Glass","Midnight","Anime","Winter","Minimal","Dark","OLED"];
const keys = every("[data-t]");
const uk = Object.fromEntries(keys.map(node=>[node.dataset.t,node.textContent]));
const steps = every("article");
const faq = every("#faq details");
// Keep the newest three releases visible as new entries are prepended.
const older = every(".release-log > a").slice(3);
const archive = document.createElement("details");
const archiveToggle = document.createElement("summary");
if(older.length){
 archive.className="release-archive";
 archive.append(archiveToggle,...older);
 one(".release-log").append(archive);
 archive.addEventListener("toggle",labelArchive);
}
function labelArchive(){
 const labels={
  uk:["Показати попередні","Згорнути"],
  en:["Show older releases","Show less"],
  ru:["Показать предыдущие","Свернуть"]
 }[lang];
 archiveToggle.textContent=archive.open ? labels[1] : labels[0]+" ("+older.length+")";
}
const copy = {
 uk: {...uk, title:document.title, light:"Світла тема", dark:"Темна тема", demo:"Демонстрація інтерфейсу",
 icons:["Основна","Скло","Північ","Аніме","Новорічна","Мінімалізм","Темна","OLED"],of:"із",
 renewal:"У Harness ця кнопка продовжує підпис. Увімкни VPN на iPhone перед поновленням.",
 hide:"У цьому меню можна прибрати програму зі списку без видалення її IPA.",
 sync:"Для звірки в Harness увімкни VPN і потягни список вниз на iPhone.",
 steps:steps.map(el=>[el.querySelector("h3").textContent,el.lastChild.textContent]),
 questions:faq.map(el=>[el.querySelector("summary").textContent,el.querySelector("p").textContent])},
 en:{today:"Today",quick:"Quick actions",filesAction:"Choose IPA in Files",vpnCheck:"Fix connection",account:"Apple account",signing:"Signing and reminders",title:"Harness — IPA installer for iPhone",start:"Get started",faq:"FAQ",download:"Download",get:"Download Harness",choose:"Select your computer’s operating system. Harness will download the latest iPhone version for you.",
 lead:"Install IPA files and refresh signatures on your iPhone. For the initial setup, you’ll need a computer and a USB cable.",
 ipa:"IPA for iPhone ↓",all:"All downloads ↗",near:"Next refresh",days:"7 days",date:"Jan 3, 2027",date2:"Jan 4, 2027",
 add:"Add IPA",mine:"My apps",refresh:"Refresh",refreshAll:"Refresh all",compare:"Sync with iPhone",catalog:"Catalog",settings:"Settings",library:"Apps",pick:"Choose an icon",
 file:"Choose a file from a trusted source and confirm installation on your phone.",first:"First steps",help:"Frequently asked questions",support:"♡ Support Harness",report:"Report a bug ↗",licenses:"Licenses",
 light:"Light mode",dark:"Dark mode",demo:"Interactive preview",icons:["Default","Glass","Midnight","Anime","Holiday","Minimal","Dark","OLED"],of:"of",
 renewal:"In Harness this button refreshes the signature. Enable the VPN on your iPhone first.",
 hide:"This menu lets you hide an app without deleting its IPA file.",sync:"To sync in Harness, enable the VPN and pull down on the list.",
 steps:[
 ["Open Harness on your PC","Download the installer for Windows x64 or a DEB-based Linux x64 system. Connect your unlocked iPhone via USB and tap Trust."],
 ["Set up your iPhone","Sign in with your Apple Account and install Harness on your iPhone. Open Harness on your own iPhone. Match both codes, approve on the computer and finish signing in on the phone."],
 ["Choose an IPA","Enable your configured VPN on your iPhone. Tap Add IPA, choose a file from a trusted source and confirm installation."]],
 questions:[
 ["Do I need my computer on the go?","After setup, you can try refreshing directly on your phone. You’ll need an internet connection and a VPN for Harness. If your iPhone refuses to connect on LTE, try Wi-Fi. Recovery may require a computer if Harness stops opening or the pairing expires."],
 ["Which iOS version do I need?","Harness targets iOS 17.4 and later. Installation and renewal are experimental. An IPA file needs signing before installation. Opening it in Safari alone won’t install it."],
 ["How do updates work?","The desktop app checks for updates on startup and asks before installing. On iPhone, enable both automatic refresh and new Harness versions in Settings. iOS chooses when to run background tasks. If you receive a reminder, tap Refresh all."],
 ["Why is a deleted app still listed?","Enable your VPN and pull down to sync. If you can’t connect, tap … next to the app and remove it from the list to stop reminders and refreshes. Your IPA stays on your phone. To undo this, open Settings → Hidden apps."],
 ["What should I do about error 62 or 70?","Your file may already be signed. Keep your VPN on, connect to Wi-Fi and return to Harness before the countdown ends. Grant local network access if prompted. Don’t revoke your certificate for this error."],
 ["Who can I share login details with?","No one. Never post passwords, Apple codes, pairing files or VPN profiles. This website does not ask for your Apple credentials. Harness is an independent project that uses a third-party Anisette service for sign-in. Only install IPA files you trust."]]},
 ru:{today:"Сегодня",quick:"Быстрые действия",filesAction:"Выбрать IPA в Файлах",vpnCheck:"Исправить подключение",account:"Аккаунт Apple",signing:"Подпись и напоминания",title:"Harness — установщик IPA для iPhone",start:"Как начать",faq:"Вопросы",download:"Скачать",get:"Скачать Harness",choose:"Выбери систему компьютера. Harness сам загрузит последнюю версию для iPhone.",
 lead:"Устанавливай IPA и продлевай подписи на iPhone. Для первого запуска подготовь компьютер и USB-кабель.",
 ipa:"IPA для iPhone ↓",all:"Все файлы ↗",near:"Ближайшее обновление",days:"7 дней",date:"3 января 2027",date2:"4 января 2027",
 add:"Добавить IPA",mine:"Мои приложения",refresh:"Обновить",refreshAll:"Обновить все",compare:"Сверить список с iPhone",catalog:"Каталог",settings:"Настройки",library:"Приложения",pick:"Выбери иконку",
 file:"Выбери файл из надёжного источника и подтверди установку на телефоне.",first:"Первый запуск",help:"Частые вопросы",support:"♡ Поддержать Harness",report:"Сообщить об ошибке ↗",licenses:"Лицензии",
 light:"Светлая тема",dark:"Тёмная тема",demo:"Демонстрация интерфейса",icons:["Основная","Стекло","Полночь","Аниме","Новый год","Минимализм","Тёмная","OLED"],of:"из",
 renewal:"В Harness эта кнопка продлевает подпись. Сначала включи VPN на iPhone.",
 hide:"В этом меню можно убрать приложение из списка и сохранить его IPA.",sync:"Для сверки в Harness включи VPN и потяни список вниз на iPhone.",
 steps:[
 ["Открой Harness на ПК","Скачай установщик для Windows x64 или Linux x64 с поддержкой DEB. Подключи разблокированный iPhone кабелем и подтверди доверие."],
 ["Настрой iPhone","Войди в аккаунт Apple и установи Harness на iPhone. Открой Harness на своём iPhone. Сверь код на обоих экранах, подтверди на ПК и заверши вход на телефоне."],
 ["Выбери IPA","Включи настроенный VPN на iPhone. Нажми «Добавить IPA», выбери файл из надёжного источника и подтверди установку."]],
 questions:[
 ["Нужен ли компьютер в дороге?","После настройки можно попробовать продлить подпись с телефона. Нужны интернет и VPN для Harness. Если iPhone отклоняет соединение через LTE, попробуй Wi-Fi. Если Harness перестал открываться или сопряжение потеряно, для восстановления может потребоваться ПК."],
 ["Какая версия iOS нужна?","Harness рассчитан на iOS 17.4 и новее. Установка и обновление остаются экспериментальными. Файл IPA нужно подписать. Открытие файла в Safari само по себе не устанавливает приложение."],
 ["Как работают обновления?","На ПК Harness проверяет версию при запуске и спрашивает разрешение перед установкой. На iPhone в настройках включи «Обновлять автоматически» и «Новые версии Harness». iOS выбирает время фонового запуска. Если пришло напоминание, нажми «Обновить все»."],
 ["Почему удалённая программа осталась в списке?","Включи VPN и потяни список вниз. Если связи нет, нажми «…» рядом с приложением → «Убрать из списка». Напоминания и обновления для него отключатся. IPA останется на телефоне. Вернуть приложение можно в разделе «Настройки» → «Скрытые приложения»."],
 ["Что делать при ошибке 62 или 70?","Возможно, файл уже подписан. Оставь VPN включённым, подключись к Wi-Fi и вернись в Harness до конца отсчёта. Разреши доступ к локальной сети, если iOS попросит. Не удаляй сертификат из-за этой ошибки."],
 ["Кому можно передавать данные входа?","Никому. Не публикуй пароль, коды Apple, файлы сопряжения и настройки VPN. Сайт не запрашивает данные Apple. Harness — независимый проект. Для входа используется сторонний сервис Anisette. Устанавливай только те IPA, которым доверяешь."]]}
};

function save(key,value){try{localStorage.setItem(key,value)}catch{}}
let lang="uk";
try{if(Object.hasOwn(copy,localStorage.harnessLang))lang=localStorage.harnessLang}catch{}
let icon=0;
let timer;
function modeLabel(){
 const label=root.dataset.mode==="light"?copy[lang].dark:copy[lang].light;
 one("#mode").setAttribute("aria-label",label);
 one("#mode").title=label;
}
one("#mode").onclick=()=>{
 root.dataset.mode=root.dataset.mode==="light"?"dark":"light";
 save("harnessMode",root.dataset.mode);
 modeLabel();
};
function tab(id){
 for(const button of every("[data-tab]")){
   const active=button.dataset.tab===id;
   button.setAttribute("aria-pressed",String(active));
   document.getElementById(button.dataset.tab).hidden=!active;
 }
 one("#note").hidden=true;
}
for(const button of every("[data-tab]"))button.onclick=()=>tab(button.dataset.tab);
function showNote(key){
 const note=one("#note");
 clearTimeout(timer);
 note.textContent=copy[lang][key];
 note.hidden=false;
 timer=setTimeout(()=>note.hidden=true,4200);
}
every(".refresh").forEach(el=>el.onclick=()=>showNote("renewal"));
one("#more").onclick=()=>showNote("hide");
one(".compare").onclick=()=>showNote("sync");
function paintIcons(){
 const t=copy[lang];
 every("#art button").forEach((button,i)=>{
   button.setAttribute("aria-pressed",String(icon===i));
   button.title=button.firstChild.alt=t.icons[i];
 });
 one("#iconName").textContent=t.icons[icon]+" · "+(icon+1)+" "+t.of+" "+files.length;
 one("#sample").src="art/"+files[icon]+".png";
}
files.forEach((file,i)=>{
 const button=document.createElement("button");
 const img=document.createElement("img");
 img.src="art/"+file+".png";
 button.append(img);
 button.onclick=()=>{
   icon=i;
   tab("library");
   paintIcons();
   const sample = one("#sample");
   sample.scrollIntoView({block:"nearest"});
   sample.classList.remove("changed");
   requestAnimationFrame(() => requestAnimationFrame(() => sample.classList.add("changed")));
 };
 one("#art").append(button);
});
function translate(){
 labelArchive();
 const t=copy[lang];
 root.lang=one("#lang").value=lang;
 one("[data-t=support]").href="support.html#"+lang;
 document.title=t.title;
 one("meta[name=description]").content=t.lead;
 one("#art").setAttribute("aria-label",t.pick);
 one("#more").setAttribute("aria-label",t.hide);
 one(".phone").setAttribute("aria-label",t.demo);
 one("#note").hidden=true;
 keys.forEach(el=>el.textContent=t[el.dataset.t]);
 steps.forEach((el,i)=>{
   el.querySelector("h3").textContent=t.steps[i][0];
   el.lastChild.textContent=t.steps[i][1];
 });
 faq.forEach((el,i)=>{
   el.querySelector("summary").textContent=t.questions[i][0];
   el.querySelector("p").textContent=t.questions[i][1];
 });
 modeLabel();
 paintIcons();
}
one("#lang").onchange=e=>{lang=e.target.value;save("harnessLang",lang);translate()};
translate();

// Neighbouring curves share a moving centre line. The ribbon widens and
// narrows gradually, without crossing strands or moving the entire backdrop.
function animateRibbon() {
 const waves = one("#waves");
 const reduce = matchMedia("(prefers-reduced-motion: reduce)");
 const count = 24;
 const strands = Array.from({length: count}, (_, index) => {
   const path = document.createElementNS(waves.namespaceURI, "path");
   const edge = Math.abs(2 * index / (count - 1) - 1);
   path.setAttribute("opacity", (0.08 + 0.25 * (1 - edge ** 2)).toFixed(3));
   waves.append(path);
   return path;
 });
 let visible = true;
 let frame = 0;
 let previous = 0;
 let time = 0;

 function draw() {
   const swell = Math.sin(time * 0.62);
   const drift = Math.sin(time * 0.42 + 1.5);
   const crest = Math.cos(time * 0.54);
   strands.forEach((path, index) => {
     const offset = index / (count - 1) - 0.5;
     const left = 480 + 35 * swell + offset * (105 + 28 * drift);
     const middle = 333 + 44 * crest + offset * (78 + 32 * swell);
     const right = 155 + 48 * drift + offset * (155 + 38 * crest);
     const slope = 200 + 46 * swell - offset * 45;
     path.setAttribute("d",
       `M -150 ${left} C 245 ${left - 115 * crest} 520 ${middle + slope} 780 ${middle}` +
       ` S 1160 ${right - 65 * swell} 1550 ${right}`);
   });
 }

 function tick(now) {
   if (!previous) previous = now;
   const elapsed = now - previous;
   if (elapsed >= 32) {
     time += Math.min(elapsed, 80) / 1000;
     previous = now;
     draw();
   }
   frame = requestAnimationFrame(tick);
 }

 function updatePlayback() {
   cancelAnimationFrame(frame);
   previous = 0;
   if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(tick);
 }

 draw();
 if ("IntersectionObserver" in window) {
   new IntersectionObserver(([entry]) => {
     visible = entry.isIntersecting;
     updatePlayback();
   }).observe(one(".hero"));
 }
 reduce.addEventListener("change", updatePlayback);
 document.addEventListener("visibilitychange", updatePlayback);
 updatePlayback();
}
animateRibbon();

if ("IntersectionObserver" in window) {
 const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
     const element = entry.target;
     if (entry.isIntersecting) {
       observer.unobserve(element);
       if (entry.boundingClientRect.top > 0 && !element.matches(":focus-within")) {
         element.classList.add("arriving");
       }
     }
   }
 });
 every("#downloads, .icons, #start h2, .steps article, #faq h2, #faq details").forEach(element => {
   if (element.matches("article")) {
     element.style.setProperty("--delay", (steps.indexOf(element) * 90) + "ms");
   }
   observer.observe(element);
 });
}

const header = one("header");
const navbar = one("nav");
function updateNavbar() {
 header.classList.toggle("compact", window.scrollY > 48);
}
updateNavbar();
window.addEventListener("scroll", updateNavbar, {passive:true});
window.addEventListener("pageshow", updateNavbar);

const glassMotion = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
navbar.addEventListener("pointermove", event => {
 if (!glassMotion.matches) return;
 const bounds = navbar.getBoundingClientRect();
 navbar.style.setProperty("--spot", (event.clientX - bounds.left) + "px");
});
navbar.addEventListener("pointerleave", () => navbar.style.removeProperty("--spot"));

// Service probes use public read-only endpoints. No report is submitted.
const statusCopy={
 uk:["Що нового","Пошук у каталозі, обране та попередні версії програм.","Поновлення за строком підпису, великий віджет і команда для Siri.","Продовження завантаження IPA, діагностика й кнопка підтримки.","Стан сервісів","Каталог","Звернення","Релізи","Перевіряємо","Доступно","Без відповіді","Перевірити ще раз"],
 ru:["Что нового","Поиск в каталоге, избранное и предыдущие версии приложений.","Обновление по сроку подписи, большой виджет и команда для Siri.","Продолжение загрузки IPA, диагностика и кнопка поддержки.","Статус сервисов","Каталог","Обращения","Релизы","Проверяем","Доступно","Нет ответа","Проверить ещё раз"],
 en:["What’s new","Search the catalog, save favorites and choose older releases.","Expiry-based refresh, a large widget and a Siri shortcut.","Resumable IPA downloads, diagnostics and a support button.","Service status","Catalog","Reports","Releases","Checking","Available","No response","Check again"]
};
const releaseCopy={
 uk:["Резервні копії, захист акаунта, теми та вибір кольору.","Завантаження інсталяторів"],
 ru:["Резервные копии, защита аккаунта, темы и выбор цвета.","Загрузки установщиков"],
 en:["Backups, account protection, themes and accent colors.","Installer downloads"]
};
let counts;
function renderCounts(){
 one("#change531").textContent={
  uk:"Виправлення входу в Apple для коду −20970 (Harness 30). Якщо iPhone не може підписати оновлення, онови Harness на ПК і встанови його поверх наявної версії з тим самим Apple ID.",
  ru:"Исправление входа в Apple для кода −20970 (Harness 30). Если iPhone не может подписать обновление, обнови Harness на ПК и установи его поверх текущей версии с тем же Apple ID.",
  en:"Apple sign-in fix for −20970 (Harness 30). If your iPhone cannot sign the update, update Harness on your computer and install over the existing app with the same Apple ID."
 }[lang];
 one("#change530").textContent={
  uk:"Автопілот враховує заряд і мережу. Після перезапуску історія показує, чи поновився підпис Harness та чи встановилася нова версія.",
  ru:"Автопилот учитывает заряд и сеть. После перезапуска в истории видно, продлён ли срок подписи Harness и установлена ли новая версия.",
  en:"Autopilot takes battery and network availability into account. After relaunch, history shows whether Harness renewed its signature or installed a new version."
 }[lang];
 one("#change520").textContent={
  uk:"Завантажуй до трьох IPA одночасно за посиланнями. Перевір назву, версію й вимоги до iOS перед встановленням. Для Safari є дія в «Командах».",
  ru:"Скачивай до трёх IPA одновременно по ссылкам. Проверь название, версию и требования к iOS перед установкой. Для Safari есть действие в «Командах».",
  en:"Download up to three IPA links at once. Review the app name, version and iOS requirements before installing. Share links from Safari with Shortcuts."
 }[lang];
 one("#change511").textContent={
  uk:"Картка оновлення тепер розташована під заголовком вкладки. Якщо місця мало, кнопки стають одна під одною.",
  ru:"Карточка обновления теперь под заголовком вкладки. Если места мало, кнопки располагаются друг под другом.",
  en:"The update card now sits below the tab title. Its buttons stack when space is tight."
 }[lang];
 one("#change510").textContent={
  uk:"Якщо VPN вимкнено, запусти свою команду Harness VPN. Після повернення Harness перевірить зв’язок і продовжить встановлення або поновлення. ПК залишається на 5.0.1.",
  ru:"Если VPN выключен, запусти свою команду Harness VPN. После возврата Harness проверит связь и продолжит установку или обновление. На ПК остаётся 5.0.1.",
  en:"If the VPN is off, run your Harness VPN shortcut. Harness checks the connection when you return and resumes installation or renewal. Desktop stays on 5.0.1."
 }[lang];
 one("#change501").textContent={
  uk:"Коли вийде нова версія, під час запуску з’явиться плашка «Оновити». Виправлено відступи на екрані «Сьогодні» та рамку кроків на ПК.",
  ru:"При выходе новой версии во время запуска появится кнопка «Обновить». Исправили отступы на экране «Сегодня» и рамку шагов на ПК.",
  en:"A banner at launch lets you update Harness or choose Later. Fixed spacing on Today and the extra border around desktop setup steps."
 }[lang];
 one("#change500").textContent={
  uk:"На iPhone відкрий «Сьогодні» для швидких дій або шукай програму у своїй бібліотеці. На ПК пройди три кроки налаштування та перетягни IPA у вікно Harness.",
  ru:"Открой «Сегодня» для быстрых действий или найди приложение в библиотеке. На ПК пройди три шага настройки и перетащи IPA в окно Harness.",
  en:"Use Today for quick actions or search your apps on iPhone. On desktop, follow the three setup steps and drag an IPA into Harness."
 }[lang];
 one("#change472").textContent={
  uk:"Під час першого запуску Harness переносить сполучення і ключ підпису разом. Достатньо звірити код та підтвердити на ПК.",
  ru:"При первом запуске Harness переносит подключение и ключ подписи вместе. Достаточно сверить код и подтвердить на ПК.",
  en:"Harness transfers pairing and the signing key together at first launch. Compare the codes and approve on your computer."
 }[lang];
 one("#change471").textContent={
  uk:"Harness розпізнає перенесений з ПК підпис. Якщо iPhone більше не довіряє комп’ютеру, підключи кабель і підтвердь довіру ще раз.",
  ru:"Harness распознаёт перенесённую с ПК подпись. Если iPhone больше не доверяет компьютеру, подключи кабель и подтверди доверие ещё раз.",
  en:"Harness recognizes signing keys transferred from your computer. If your iPhone no longer trusts it, reconnect over USB and confirm trust again."
 }[lang];
 one("#change47").textContent=releaseCopy[lang][0];
 if(!counts)return;
 one("#counts h3").textContent=releaseCopy[lang][1];
 one("#counts small").textContent="GitHub Releases · "+new Date(counts.date+"T12:00:00Z").toLocaleDateString(lang,{timeZone:"UTC",dateStyle:"medium"});
 one("#counts dl").replaceChildren();
 for(const [name,n] of [["iPhone",counts.iphone],["Windows",counts.windows],["Linux",counts.linux]]){
  const dt=document.createElement("dt"), dd=document.createElement("dd");
  dt.textContent=name;
  dd.textContent=n.toLocaleString(lang);
  one("#counts dl").append(dt,dd);
 }
 one("#counts").hidden=false;
}
fetch("downloads.json",{credentials:"omit"}).then(r=>r.json()).then(data=>{
 if([data.iphone,data.windows,data.linux].every(Number.isSafeInteger)){counts=data;renderCounts()}
}).catch(()=>{});
const probes=[8,8,8];
function renderStatus(){
 renderCounts();
 const t=statusCopy[lang];
 ["whats-new","change46","change45","change44","service-title"].forEach((id,i)=>one("#"+id).textContent=t[i]);
 every("#services b").forEach((el,i)=>{
  el.previousElementSibling.textContent=t[i+5];
  el.textContent=t[probes[i]];
  el.dataset.ok=["pending","yes","no"][probes[i]-8];
 });
 one("#recheck").textContent=t[11];
}
async function checkServices(){
 const base="https://iharness-reports.iharness.workers.dev";
 const urls=[base+"/catalog",base+"/health",base+"/releases"];
 one("#recheck").disabled=true;
 probes.fill(8);
 renderStatus();
 await Promise.all(urls.map(async(url,i)=>{
  try{
   const response=await fetch(url,{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(9000)});
   const ok=response.ok && (i===0 ? Array.isArray((await response.json()).items) : (await response.text())==="ok");
   probes[i]=ok?9:10;
  }catch{probes[i]=10}
  renderStatus();
 }));
 one("#recheck").disabled=false;
}
one("#lang").addEventListener("change",renderStatus);
one("#recheck").onclick=checkServices;
checkServices();
