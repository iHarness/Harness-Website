[![Harness Web — сайт, завантаження та приватні звіти](art/readme.svg)](https://iharness.github.io/Harness-Website/)

<p align="center">
  <a href="https://iharness.github.io/Harness-Website/"><strong>Відкрити сайт</strong></a>　/　
  <a href="https://github.com/iHarness/Harness-Website/releases/latest"><strong>Завантажити Harness</strong></a>　/　
  <a href="https://iharness.github.io/Harness-Website/report.html"><strong>Повідомити про помилку</strong></a>
</p>

Тут зберігаються сайт Harness, файли релізів і код приватної форми для звернень. Вихідний код програм для iPhone, Windows і Linux доступний у [Harness-App](https://github.com/iHarness/Harness-App).

## Де що змінювати

| Сторінка | Файли |
| --- | --- |
| Головна, інструкція й часті запитання | [index.html](index.html) · [site.js](site.js) |
| Теми, анімації й вигляд на телефоні | [style.css](style.css) · [Графіка](art) |
| Форма повідомлення про помилку | [report.html](report.html) · [report.js](report.js) |
| Доступ команди та зберігання звернень | [Worker](reports/worker.mjs) · [Схема D1](reports/schema.sql) |

## Локальний перегляд

З кореня репозиторію запусти вебсервер. Для перегляду сторінок достатньо Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Відкрий [головну](http://127.0.0.1:8000/) або [форму](http://127.0.0.1:8000/report.html). Перед змінами в дизайні перевір обидві теми, перемикання мов і вузький екран.

## Як працюють звернення

Сторінки віддає GitHub Pages. Коли користувач надсилає форму, Cloudflare Worker перевіряє поля й записує звернення в D1. Щоб переглянути звіти, потрібно увійти через GitHub. Worker перевіряє активне членство в iHarness. Щогодини він видаляє записи, старші за 90 днів.

> [!IMPORTANT]
> Локальна сторінка використовує адресу з [report.js](report.js). Для перевірки без надсилання даних запусти тести з Node.js 24. Вони працюють із базою в пам’яті.

```sh
node reports/test.mjs
```

[Налаштування приватної форми](reports/README.md) · [Вхід для команди](https://iharness-reports.iharness.workers.dev/team)

## Релізи

Кнопки завантаження ведуть до [останнього релізу](https://github.com/iHarness/Harness-Website/releases/latest). Програма на ПК перевіряє підпис завантаженого IPA. Нову версію для iPhone можна випустити окремо від інсталяторів для ПК. [Як підготувати реліз](https://github.com/iHarness/Harness-App/blob/main/docs/release.md).

---

**Harness** від [@smokedevv](https://github.com/smokedevv). Версія для ПК використовує [iloader](https://github.com/nab138/iloader). [Ліцензії](notices.txt). Незалежний проєкт, не пов’язаний з Apple чи командою iloader.

## Керування випуском

- Відредагуй notice.json у GitHub, щоб показати текстове оголошення на iPhone. Вкажи унікальний id, межі збірок firstBuild і lastBuild включно, час завершення until в секундах Unix та текст uk, ru, en до 360 символів. Зміна id повторно показує закрите оголошення. Для вимкнення опублікуй null.
- beta.json містить підписаний опис тестового випуску або null без переносу рядка, коли тестового випуску немає. [Порядок публікації](https://github.com/iHarness/Harness-App/blob/main/docs/release.md).
- Після релізу онови downloads.json через `python3 scripts/count-downloads.py`. Використовуються лише агреговані лічильники завантажень інсталяторів стабільних випусків GitHub, включно з повторними запитами. Дата зрізу показана на сайті.
