# Приватні звіти Harness

Сайт залишається на GitHub Pages. Для форми використовується окремий Worker і D1. У браузері немає ключів. Звіти зберігаються до 90 днів, очищення щогодини. Ліміт становить п’ять спроб за хвилину на IP у точці обробки. IP не записується до таблиці.

## Запуск

З каталогу reports виконай команди у своєму обліковому записі Cloudflare.

1. Перевір код через `node test.mjs` (Node 24). Виконай `npx wrangler@4 login`, потім `npx wrangler@4 d1 create iharness-reports`. Вкажи ідентифікатор бази у wrangler.toml.
2. Виконай `npx wrangler@4 d1 execute iharness-reports --remote --file=schema.sql`. Для першого розгортання виконай `npx wrangler@4 deploy`. До налаштування авторизації приймання звернень заблоковане.
3. Зареєструй GitHub OAuth App у налаштуваннях iHarness. Homepage — https://iharness.github.io/Harness-Website/ . Callback — адреса Worker із закінченням /callback. Увімкни доступ застосунку до організації. Введи значення через `npx wrangler@4 secret put CLIENT_ID` і `npx wrangler@4 secret put CLIENT_SECRET`. Не записуй секрет у Git, Pages, чат або параметри команд.
4. Перейди на /team. GitHub запитує read:org. Під час кожного перегляду Worker перевіряє активне членство через /user/memberships/orgs/iHarness. Перевір доступ з акаунтом учасника й відмову зі стороннім акаунтом. Токен не зберігається. Вимкни запис URL запитів авторизації сторонніми системами аналітики.
5. У report.js задай endpoint як HTTPS-адресу Worker без кінцевого слеша. Опублікуй зміни на Pages. Перевір тестове звернення без особистих даних і його появу у списку команди. Стара форма GitHub лишається резервною до підключення.
