const endpoint='https://iharness-reports.iharness.workers.dev'
const $=s=>document.querySelector(s)
const local={
 uk:['Скопіювати звіт','Скопійовано. Звіт нікуди не надіслано.','Не вдалося скопіювати. Виділи текст нижче вручну.','Дані залишаються на цьому пристрої. Приватне надсилання ще недоступне. Якщо вставиш звіт у GitHub Issues, його бачитимуть усі. Не додавай паролі, ключі чи особисті дані.'],
 en:['Copy report','Copied. Nothing was sent.','Select and copy the text below manually.','Your draft stays on this device. Private delivery is not available yet. Anything you post on GitHub Issues is public. Leave out passwords, keys and personal details.'],
 ru:['Скопировать отчёт','Скопировано. Отчёт никуда не отправлен.','Выдели и скопируй текст ниже вручную.','Данные остаются на устройстве. Приватная отправка пока недоступна. Если вставишь отчёт в GitHub Issues, его увидят все. Не добавляй пароли, ключи и личные данные.']}
const form=$('form'),lang=$('#lang'),statusText=$('#status')
const labels={
uk:['Повідомити про помилку','Звіт бачать лише учасники iHarness. Не додавай Apple ID, паролі, ключі чи коди входу. Звіти зберігаються до 90 днів.','Платформа','Версія Harness','Що не працює?','Як повторити помилку?','Що ти натиснув, чого очікував і що побачив? Додай номер помилки, якщо є.','Надіслати звіт','Вхід для команди ↗','Звіт отримано. Номер звернення — ','Не вдалося надіслати. Текст збережено на цій сторінці. Спробуй пізніше.','Приватна форма ще не підключена. Поки що можна залишити публічне звернення без особистих даних.','Відкрити GitHub Issues ↗'],
en:['Report a bug','Only iHarness members can read reports. Do not include Apple IDs, passwords, keys or login codes. Reports are kept for up to 90 days.','Platform','Harness version','What went wrong?','How can we reproduce it?','Describe your steps, expected result, actual result and error number if available.','Send report','Team sign-in ↗','Report received. Reference — ','Could not send. Your text is still on this page. Try again later.','Private reporting is not connected yet. You can file a public issue without personal information.','Open GitHub Issues ↗'],
ru:['Сообщить об ошибке','Отчёты видны только участникам iHarness. Не добавляй Apple ID, пароли, ключи или коды входа. Срок хранения до 90 дней.','Платформа','Версия Harness','Что не работает?','Как повторить ошибку?','Что ты нажал, чего ожидал и что увидел? Укажи номер ошибки, если есть.','Отправить отчёт','Вход для команды ↗','Отчёт получен. Номер — ','Не удалось отправить. Текст остался на странице. Попробуй позже.','Приватная форма ещё не подключена. Пока можно оставить публичное обращение без личных данных.','Открыть GitHub Issues ↗']}
let receipt='',failed=false
function render(){
 const t=labels[lang.value]
 document.documentElement.lang=lang.value
 document.title='Harness · '+t[0]
 $('h1').textContent=t[0]
 $('#privacy').textContent=endpoint?t[1]:local[lang.value][3]
 document.querySelectorAll('label span').forEach((el,i)=>el.textContent=t[2+i])
 $('textarea').placeholder=t[6]
 $('button').textContent=endpoint?t[7]:local[lang.value][0]
 $('#team').textContent=t[8]
 $('#team').href=endpoint+'/team'
 $('#team').hidden=!endpoint
 $('#backup').hidden=!!endpoint
 $('#backup').textContent=t[12]
 form.hidden=!!receipt
 statusText.textContent=receipt?t[9]+receipt:failed?t[10]:''
}
try{document.documentElement.dataset.mode=localStorage.harnessMode||'dark';if(Object.hasOwn(labels,localStorage.harnessLang))lang.value=localStorage.harnessLang}catch{}
// Only prefill non-sensitive metadata. The person writing the report submits it.
const preset = new URLSearchParams(location.hash.slice(1))
const diagnostic = preset.get('diagnostic') || ''
if (/^iOS [0-9]{1,3}[.][0-9]{1,3}[.][0-9]{1,3} · Harness #[0-9]{1,8}( · E[0-9]{1,6})?$/.test(diagnostic)) {
 form.elements.details.value=diagnostic+'\n\n'
 history.replaceState(null,'',location.pathname)
}
const platform = preset.get('platform')
const version = preset.get('version') || ''
const language = preset.get('lang')
if (['iPhone', 'Windows', 'Linux', 'Web'].includes(platform)) form.elements.platform.value = platform
if (/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(version)) form.elements.version.value = version
if (Object.hasOwn(labels, language)) lang.value = language
lang.onchange=()=>{try{localStorage.harnessLang=lang.value}catch{}render()}
form.onsubmit=async e=>{
 e.preventDefault()
 if($('button').disabled)return
 if(!endpoint){
 const d=new FormData(form)
 const report=[d.get('title'),d.get('platform')+' · Harness '+d.get('version'),d.get('details')].join('\n\n')
 try{await navigator.clipboard.writeText(report);statusText.textContent=local[lang.value][1]}
 catch{statusText.textContent=local[lang.value][2]+'\n\n'+report}
 return
 }
 $('button').disabled=true
 try{
 const res=await fetch(endpoint+'/reports',{method:'POST',body:new URLSearchParams(new FormData(form)),credentials:'omit',signal:AbortSignal.timeout(20000)})
 const id=await res.text()
 if(res.status!==201||!/^[-a-f0-9]{36}$/.test(id))throw Error()
 receipt=id;form.reset()
 }catch{failed=true}finally{$('button').disabled=false;render()}
}
render()
