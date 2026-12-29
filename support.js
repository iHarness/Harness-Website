// Only a public jar link belongs here. Never derive the recipient from the URL.
const jar = "https://send.monobank.ua/jar/3qQmoQcFPx"
const copy = {
  uk: ["Підтримати Harness", "Harness безкоштовний. Ти можеш підтримати розробку, поставити зірку на GitHub або розповісти, що варто виправити.", "Підтримати через mono ↗", "Суму обираєш на сторінці mono. Внесок добровільний і не відкриває додаткових функцій.", "Прийом донатів ще не відкрито.", "☆ Поставити зірку на GitHub", "Повідомити про помилку"],
  en: ["Support Harness", "Harness is free. You can support development, star the project on GitHub or tell us what needs fixing.", "Donate via mono ↗", "Choose an amount on mono. Donations are optional and do not unlock extra features.", "Donations are not open yet.", "☆ Star on GitHub", "Report a bug"],
  ru: ["Поддержать Harness", "Harness бесплатный. Можно поддержать разработку, поставить звезду на GitHub или рассказать, что стоит исправить.", "Поддержать через mono ↗", "Сумму выбираешь на странице mono. Взнос добровольный и не открывает дополнительных функций.", "Приём донатов ещё не открыт.", "☆ Поставить звезду на GitHub", "Сообщить об ошибке"]
}
const select = document.querySelector("#language")
const button = document.querySelector("#donate")
if (/^https:\/\/(send\.monobank\.ua|mono\.bank)\/jar\/[a-zA-Z0-9_-]+$/.test(jar)) {
  button.href = jar
  button.hidden = false
}
function render() {
  const lang = select.value
  const [title, intro, donate, note, pending, star, report] = copy[lang]
  document.documentElement.lang = lang
  document.title = document.querySelector("h1").textContent = title
  document.querySelector("#intro").textContent = intro
  button.textContent = donate
  document.querySelector("#notice").textContent = button.hidden ? pending : note
  document.querySelector("#star").textContent = star
  document.querySelector("#feedback").textContent = report
}
let language = location.hash.slice(1)
try {
  document.documentElement.dataset.mode = localStorage.harnessMode || "dark"
  if (!Object.hasOwn(copy,language)) language = localStorage.harnessLang
} catch {}
select.value = Object.hasOwn(copy,language) ? language : "uk"
select.onchange = render
render()
