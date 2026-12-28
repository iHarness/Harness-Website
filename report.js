const endpoint=''
const $=s=>document.querySelector(s)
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
 $('#privacy').textContent=t[endpoint?1:11]
 document.querySelectorAll('label span').forEach((el,i)=>el.textContent=t[2+i])
 $('textarea').placeholder=t[6]
 $('button').textContent=t[7]
 $('#team').textContent=t[8]
 $('#team').href=endpoint+'/team'
 $('#team').hidden=!endpoint
 $('#backup').hidden=!!endpoint
 $('#backup').textContent=t[12]
 form.hidden=!endpoint||!!receipt
 statusText.textContent=receipt?t[9]+receipt:failed?t[10]:''
}
try{document.documentElement.dataset.mode=localStorage.harnessMode||'dark';if(Object.hasOwn(labels,localStorage.harnessLang))lang.value=localStorage.harnessLang}catch{}
lang.onchange=()=>{try{localStorage.harnessLang=lang.value}catch{}render()}
form.onsubmit=async e=>{
 e.preventDefault()
 if(!endpoint||$('button').disabled)return
 $('button').disabled=true
 try{
 const res=await fetch(endpoint+'/reports',{method:'POST',body:new URLSearchParams(new FormData(form)),credentials:'omit',signal:AbortSignal.timeout(20000)})
 const id=await res.text()
 if(res.status!==201||!/^[-a-f0-9]{36}$/.test(id))throw Error()
 receipt=id;form.reset()
 }catch{failed=true}finally{$('button').disabled=false;render()}
}
render()
