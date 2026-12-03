/* ---------------- EN / UA for the case pages ----------------
   Loaded in <head>. Pages are written in English; for UA, I18N.apply() swaps every element whose
   English content is in the dictionary below (it is called right after </main>, before the page's own scripts).
   The language is shared with the home page through localStorage('lang'). Product UI inside the phone and
   desktop mock-ups stays in English on purpose: it shows the real product. */
(() => {
  let l = null;
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch (e) {}
  if (!l) l = /^uk\b/i.test(navigator.language || '') ? 'uk' : 'en';
  if (l === 'ua') l = 'uk';
  if (l !== 'uk') l = 'en';
  window.LANG = l; document.documentElement.lang = l;
  window.T = (en, uk) => l === 'uk' ? uk : en;

  const CSS = `
  .bar-r { grid-column: 3; justify-self: end; display: flex; align-items: center; gap: 12px; }
  .lang { display: inline-flex; box-shadow: inset 0 0 0 1px rgba(23, 69, 126, .32); background: rgba(255, 255, 255, .6); }
  .lang button { appearance: none; border: 0; background: none; cursor: pointer; color: rgba(23, 69, 126, .62);
    font: 500 11px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .06em; padding: 7px 8px 6px; transition: color .15s, background-color .15s; }
  .lang button[aria-pressed="true"] { background: #17457e; color: #fff; cursor: default; }
  .lang button:not([aria-pressed="true"]):hover { color: #17457e; background: rgba(23, 69, 126, .08); }
  .lang button:focus-visible { outline: 1px dashed #17457e; outline-offset: 2px; }
  .lang-veil { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 200; image-rendering: pixelated; pointer-events: none; }
  @media (max-width: 600px) { .bar-r { gap: 8px; } .lang button[aria-pressed="true"] { display: none; } }
  html[lang="uk"] { --display: "Cormorant Garamond", "Instrument Serif", serif; --text: "Literata", "Newsreader", serif; }
  html[lang="uk"] :is(.btn, .h2, .lead, .info dd, .steps b, .statement, .persona h3, .insights b, .hmw li, .story b, .dtx h3, .ins b, .stmt, .facts b, .pts li, .fcap h3, .pc .nm) { font-weight: 500; }
  html[lang="uk"] :is(.lead, .stmt, .h2, .fcap h3) { text-wrap: pretty; }
  /* CV sheet: Barlow has no Cyrillic, IBM Plex Sans takes its place */
  html[lang="uk"] :is(.cv-name, .cv-role, .cv-h, .xp .t b) { font-family: "IBM Plex Sans", "Barlow", sans-serif; }
  html[lang="uk"] .cv-name { letter-spacing: .04em; }
  .tool .bar-r { gap: 10px; }
  /* project names stay Latin, so they keep the original Instrument Serif */
  html[lang="uk"] :is(.hero h1, .next .t, .sl-cap .t, .sl-cap .nm, .pc .nm) { font-family: "Instrument Serif", serif; font-weight: 400; }`;
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  if (l === 'uk') document.head.insertAdjacentHTML('beforeend',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;1,7..72,400' +
    (/\/cv(\.html)?$/.test(location.pathname) ? '&family=IBM+Plex+Sans:wght@500;600' : '') + '&display=swap">');

  /* ---------- dictionary: English innerHTML (or plain text) → Ukrainian ---------- */
  const D = {
    /* shared */
    '<span class="ic" aria-hidden="true">←</span>All work<kbd>Esc</kbd>': '<span class="ic" aria-hidden="true">←</span>Усі проєкти<kbd>Esc</kbd>',
    'Let’s talk<span class="ic" aria-hidden="true">→</span>': 'Поговорімо<span class="ic" aria-hidden="true">→</span>',
    'Scope': 'Напрям', 'Role': 'Роль', 'Platform': 'Платформа', 'Deliverables': 'Що зроблено', 'Focus': 'Фокус',
    'Product designer': 'Продуктовий дизайнер',
    'Overview': 'Огляд', 'Problem': 'Проблема', 'Decision': 'Рішення', 'Key screens': 'Ключові екрани',
    'Structure & system': 'Структура й дизайн-система', 'Result': 'Результат', 'More projects': 'Інші проєкти',
    'Working on something <em>similar?</em>': 'Працюєте над <em>чимось схожим?</em>',
    'Success targets set for the first release — not measured results.': 'Це цільові показники для першого релізу, а не виміряні результати.',
    'Mobile app · Travel': 'Мобільний застосунок · Подорожі',
    'Web app · B2B SaaS': 'Вебзастосунок · B2B SaaS',
    'Web app · SaaS': 'Вебзастосунок · SaaS',
    'Mobile app': 'Мобільний застосунок',
    'Mobile app · Automotive': 'Мобільний застосунок · Автосервіс',
    'Mobile app · IoT': 'Мобільний застосунок · IoT',
    'Mobile · Travel': 'Мобайл · Подорожі',
    'Mobile · Automotive': 'Мобайл · Автосервіс',
    'Mobile · IoT': 'Мобайл · IoT',
    'Product UI · Flows': 'Інтерфейс продукту · Сценарії',
    'Onboarding': 'Онбординг', 'Dashboard': 'Дашборд', 'Analytics': 'Аналітика', 'Projects': 'Проєкти', 'Team': 'Команда',
    'Settings': 'Налаштування', 'Notifications': 'Сповіщення', 'Profile': 'Профіль', 'Search': 'Пошук', 'Booking': 'Запис',
    'Map': 'Мапа', 'Alerts': 'Сповіщення', 'Devices': 'Пристрої',
    // palette swatches
    'Sky': 'Небо', 'Surface': 'Поверхня', 'Ink': 'Текст', 'Action': 'Дія', 'Action, light': 'Дія, світлий', 'Action, soft': 'Дія, мʼякий',
    'Chip': 'Чип', 'Success': 'Успіх', 'Warning': 'Попередження', 'Canvas': 'Фон', 'Raised': 'Піднятий шар', 'Critical': 'Критичний',
    'Primary': 'Основний', 'Primary, off': 'Основний, неактивний', 'Ongoing': 'У процесі', 'Attention': 'Увага',
    'Destructive': 'Видалення', 'Border': 'Рамка', 'Card': 'Картка', 'Muted': 'Приглушений', 'Rating': 'Рейтинг', 'Done': 'Готово',
    'Power': 'Енергія', 'Water': 'Вода', 'Propane': 'Пропан', 'Waste': 'Сіра вода',

    /* Wander */
    'Planning a trip by mood, not by destination — six short answers, five trips that fit.': 'Подорож, яку планують за настроєм, а не за напрямком: шість коротких відповідей — і пʼять варіантів, що підходять.',
    'iOS': 'iOS',
    'Search · Planning': 'Пошук · Планування',
    'Plan a trip — 393 × 852': 'Планування подорожі — 393 × 852',
    'From departure to five matches': 'Від міста вильоту до пʼяти варіантів',
    'Wander is a trip planner for people who know how they want to travel but not yet where: it turns mood, company, dates and budget into five matching trips — with flights, a stay and a day-by-day plan.':
      'Wander — планувальник для тих, хто знає, як хоче подорожувати, але ще не знає куди. Застосунок перетворює настрій, компанію, дати й бюджет на пʼять відповідних подорожей — з перельотом, житлом і планом на кожен день.',
    'I designed it end to end — reviewing how travel apps start a search, mapping the flow from the first question to a booked trip, and designing the UI, the illustration style and the components behind it.':
      'Я спроєктував його від початку до кінця: проаналізував, з чого починається пошук у тревел-застосунках, вибудував сценарій від першого питання до заброньованої подорожі, розробив інтерфейс, стиль ілюстрацій і компоненти.',
    'Plan a trip': 'Планування',
    'Who’s coming — add or remove': 'Хто їде — додати чи прибрати',
    'Matches & trip': 'Варіанти й подорож',
    'Travel apps open with an empty “Where to?”. Most people can’t answer it yet — they know the budget, the week off and the kind of trip they want.':
      'Тревел-застосунки починають із порожнього поля «Куди?». Більшість людей ще не знає відповіді — зате знає бюджет, вільний тиждень і те, якою має бути поїздка.',
    'Where to?': 'Куди?',
    'the first question most travel apps ask — and the hardest one': 'перше питання в більшості тревел-застосунків — і найскладніше',
    'Many tabs': 'Купа вкладок',
    'flights, stays, weather and the plan live in different places': 'перельоти, житло, погода й план розкидані по різних місцях',
    'Price late': 'Ціна в кінці',
    'the cost of the whole trip shows up only at checkout': 'вартість усієї поїздки видно лише на етапі оплати',
    'Trip mood — one or a few': 'Настрій подорожі — один або кілька',
    'Dates — flexible months': 'Дати — гнучкі місяці',
    'Ask what people already know — mood, company, dates, budget — and let the app answer the “where”.':
      'Питати те, що людина вже знає, — настрій, компанію, дати, бюджет, — а відповідь на «куди» залишити застосунку.',
    '<span class="meta">01</span>One question per screen, with the answer echoed on the Continue button': '<span class="meta">01</span>Одне питання на екран, а вибрана відповідь повторюється на кнопці Continue',
    '<span class="meta">02</span>No dead ends: “Surprise me”, flexible months and “No dates” are valid answers': '<span class="meta">02</span>Жодних глухих кутів: «Surprise me», гнучкі місяці й «No dates» — теж відповіді',
    '<span class="meta">03</span>Every match explains itself — match score, full price and why it fits': '<span class="meta">03</span>Кожен варіант пояснює себе: відсоток збігу, повна ціна й чому він підходить',
    'From a match to a day plan': 'Від варіанта до плану на день',
    'Trip plan — day 3': 'План подорожі — день 3',
    'Keep the context': 'Контекст завжди перед очима',
    'Destination, dates and travelers stay in the header — the answers from the start never scroll away.': 'Напрямок, дати й мандрівники лишаються в шапці — відповіді з початку не зникають під час прокрутки.',
    'Flight and stay first': 'Спершу переліт і житло',
    'The two biggest costs sit on top as cards, before any sightseeing.': 'Дві найбільші витрати — нагорі, у вигляді карток, ще до екскурсій.',
    'One day at a time': 'Один день за раз',
    'A strip of days instead of one long list — any day is a tap away.': 'Стрічка днів замість одного довгого списку — до будь-якого дня один тап.',
    'A theme for each day': 'Тема для кожного дня',
    'A short title and the forecast say what the day is about before the details.': 'Короткий заголовок і прогноз погоди пояснюють, про що цей день, ще до деталей.',
    'Stops on a timeline': 'Зупинки на таймлайні',
    'Travel time between stops is part of the plan, and each stop shows what’s already booked.': 'Час у дорозі між зупинками — частина плану, а кожна зупинка показує, що вже заброньовано.',
    'Book the whole trip': 'Уся подорож одним бронюванням',
    'One price for everyone going — flights, stay and plan in a single step.': 'Одна ціна на всіх, хто їде: перельоти, житло й план — за один крок.',
    'Trip detail — Tenerife': 'Деталі подорожі — Тенерифе',
    'Trip detail — the island as a map': 'Деталі подорожі — острів як мапа',
    'Places sit on an illustrated map; picking one turns the stamp strip below to its photo, distance and height.': 'Місця розташовані на ілюстрованій мапі. Якщо вибрати одне, стрічка марок нижче покаже його фото, відстань і висоту.',
    'Explore': 'Огляд',
    'Explore — the next trip': 'Огляд — наступна подорож',
    'Returning people land here: a countdown to the booked trip, a new search one tap away, and ideas by mood and budget.': 'Сюди потрапляють ті, хто повертається: зворотний відлік до заброньованої подорожі, новий пошук в один тап та ідеї за настроєм і бюджетом.',
    'My trips — upcoming': 'Мої подорожі — майбутні',
    'My trips — all before you go': 'Мої подорожі — усе перед вильотом',
    'Boarding pass, hotel and a checklist on one screen, with what still needs doing on top.': 'Посадковий талон, готель і чек-лист на одному екрані, а те, що ще треба зробити, — нагорі.',
    'My trips — saved': 'Мої подорожі — збережені',
    'Passport — stamps': 'Паспорт — марки',
    'From · Mood · Who · Dates · Budget · Extras': 'Звідки · Настрій · Хто · Дати · Бюджет · Додатково',
    'Matches': 'Варіанти',
    'Top 5 · Match score · Why it fits': 'Топ-5 · Відсоток збігу · Чому підходить',
    'Trip': 'Подорож',
    'Map · Places · Day plan · Book': 'Мапа · Місця · План на день · Бронювання',
    'Next trip · Moods · Ideas': 'Наступна подорож · Настрої · Ідеї',
    'My trips': 'Мої подорожі',
    'Upcoming · Saved · Past': 'Майбутні · Збережені · Минулі',
    'Passport': 'Паспорт',
    'Stamps · Stats · Travel taste': 'Марки · Статистика · Вподобання',
    'A pale sky and 3D illustrations keep it light; blue has one job — the next step.': 'Бліде небо й 3D-ілюстрації дають відчуття легкості, а синій має одне завдання — показати наступний крок.',
    'A planner that starts with how you want to travel and ends with a booked trip — search, matches, a day plan and the screens that bring people back.':
      'Планувальник, який починається з того, як ви хочете подорожувати, і закінчується заброньованою поїздкою: пошук, варіанти, план на кожен день і екрани, до яких хочеться повертатися.',
    'from the first question to five matches': 'від першого питання до пʼяти варіантів',
    'of people who start the flow reach the matches': 'тих, хто почав сценарій, доходять до варіантів',
    'of matches saved or opened in detail': 'варіантів зберігають або відкривають детально',
    'of people with a past trip start a new one': 'тих, хто вже подорожував, починають нову подорож',

    /* FlowOps */
    'Turning a team’s routine into rules it can see, test and trust — next to the projects they run.': 'Рутина команди стає правилами, які видно, можна перевірити й яким можна довіряти, — поруч із проєктами, над якими вона працює.',
    'Desktop web': 'Вебверсія для десктопа',
    'Product UI · UI kit': 'Інтерфейс продукту · UI-кіт',
    'Automation · Data': 'Автоматизація · Дані',
    'Dashboard — 1440 × 1024': 'Дашборд — 1440 × 1024',
    'FlowOps is a workspace for small product teams: projects, a visual automation builder and business analytics built on one data model.':
      'FlowOps — робочий простір для невеликих продуктових команд: проєкти, візуальний конструктор автоматизацій і бізнес-аналітика на одній моделі даних.',
    'I designed it end to end — framing the problem, reviewing how existing tools handle automation, defining the structure and key flows, and designing the UI and the kit behind it.':
      'Я спроєктував його від початку до кінця: сформулював проблему, проаналізував, як автоматизацію вирішують наявні інструменти, визначив структуру й ключові сценарії, розробив інтерфейс і UI-кіт.',
    'Projects — board': 'Проєкти — дошка',
    'Teams keep their work in a tracker, their rules in a separate automation tool and their numbers in a third app. Status updates are done by hand — and nobody sees what it all adds up to.':
      'Команди ведуть задачі в трекері, правила — в окремому інструменті автоматизації, а цифри — ще в третьому. Статуси оновлюють вручну, і ніхто не бачить, що з усього цього виходить.',
    '3 tools': '3 інструменти',
    'for one process — tracker, automation, reports': 'на один процес — трекер, автоматизація, звіти',
    'By hand': 'Вручну',
    'moving tasks, pinging people, writing the same update twice': 'переносити задачі, смикати людей, писати той самий апдейт двічі',
    'No proof': 'Без доказів',
    'no screen answers “is this tool worth it?”': 'жоден екран не відповідає на питання «а чи вартий цей інструмент грошей?»',
    'Projects — list, task open in place': 'Проєкти — список, задача відкривається на місці',
    'Analytics — explore a metric': 'Аналітика — розбір метрики',
    'Put the rules next to the work — drawn as a flow, tested before they run, and measured once they do.': 'Розмістити правила поруч із роботою: намалювати їх як схему, перевірити до запуску й вимірювати після.',
    '<span class="meta">01</span>A canvas instead of rule lists, so every branch is visible': '<span class="meta">01</span>Полотно замість списків правил — кожну гілку видно',
    '<span class="meta">02</span>Test one step on a sample task before it touches real work': '<span class="meta">02</span>Перевірка кроку на тестовій задачі, перш ніж він зачепить реальну роботу',
    '<span class="meta">03</span>Every run shows up in analytics, next to the business numbers': '<span class="meta">03</span>Кожен запуск потрапляє в аналітику — поруч із бізнес-показниками',
    'How a rule becomes an automation': 'Як правило стає автоматизацією',
    'Automation builder': 'Конструктор автоматизацій',
    'Pick a trigger': 'Вибір тригера',
    'Start + “Task is created”. Templates prefill the pair, so the canvas is never empty.': 'Start + «Task is created». Шаблони заповнюють цю пару заздалегідь, тож полотно ніколи не порожнє.',
    'Add a condition': 'Умова',
    'Priority splits the flow. The choice is visible right on the node.': 'Пріоритет розгалужує процес. Вибір видно прямо на вузлі.',
    'Choose what happens': 'Що станеться далі',
    'Every branch is drawn — nothing runs where you can’t see it.': 'Кожна гілка намальована — нічого не запускається там, де ви цього не бачите.',
    'Reach for more nodes': 'Більше вузлів',
    'The library is grouped by job: highlights first, helpers next, dev tools — code, webhook, HTTP — last.': 'Бібліотека згрупована за призначенням: спершу основне, далі допоміжне, а інструменти для розробників — code, webhook, HTTP — наприкінці.',
    'Test one step': 'Перевірка кроку',
    '⌘/Ctrl + G tries a step on a sample task before it touches real work.': '⌘/Ctrl + G запускає крок на тестовій задачі, перш ніж він зачепить реальну роботу.',
    'Run it': 'Запуск',
    'Runs and success rate then show up in Analytics.': 'Кількість запусків і відсоток успішних потім зʼявляються в аналітиці.',
    'Dashboard — what needs me now': 'Дашборд — що потребує уваги зараз',
    'Insights, active projects and priorities in order of urgency, instead of a wall of equal widgets.': 'Інсайти, активні проєкти й пріоритети за терміновістю — замість стіни однакових віджетів.',
    'Analytics — work next to revenue': 'Аналітика — робота поруч із доходом',
    'MRR, churn and active users share a page with feature usage, where the automation builder shows its runs and success rate.': 'MRR, відтік і активні користувачі — на одній сторінці з використанням функцій, де конструктор автоматизацій показує свої запуски й відсоток успішних.',
    'Team — invite': 'Команда — запрошення',
    'Team — access set on the spot': 'Команда — доступ одразу під час запрошення',
    'Several people per invite, each with a team and access level — wrong access is how automations touch the wrong tasks.': 'Кілька людей в одному запрошенні, кожному — команда й рівень доступу: через неправильний доступ автоматизації чіпають не ті задачі.',
    'Projects — filters': 'Проєкти — фільтри',
    'Settings — integrations': 'Налаштування — інтеграції',
    'Insights · Projects · Priorities': 'Інсайти · Проєкти · Пріоритети',
    'List · Board · Calendar · Analytics': 'Список · Дошка · Календар · Аналітика',
    'Automations': 'Автоматизації',
    'Canvas · Nodes · Test & run': 'Полотно · Вузли · Тест і запуск',
    'KPIs · Usage · Explore': 'KPI · Використання · Аналіз',
    'Members · Invite & roles': 'Учасники · Запрошення й ролі',
    '7 focused sections': '7 тематичних розділів',
    'Near-black surfaces keep data-heavy screens calm; violet has one job — the next action.': 'Майже чорні поверхні заспокоюють екрани, насичені даними, а фіолетовий має одне завдання — наступна дія.',
    'One workspace instead of three tools: projects, a visual automation builder and analytics on one data model — with the UI kit to grow it.':
      'Один робочий простір замість трьох інструментів: проєкти, візуальний конструктор автоматизацій та аналітика на одній моделі даних — і UI-кіт, щоб розвивати продукт далі.',
    '&lt; 5 min': '&lt; 5 хв', '< 5 min': '&lt; 5 хв',
    'to a first working automation': 'до першої робочої автоматизації',
    'of new workspaces automate in week 1': 'нових робочих просторів запускають автоматизацію в перший тиждень',
    'manual status changes per task': 'ручних змін статусу на задачу',
    '5 users': '5 користувачів',
    'first test: can a lead build a branching rule alone?': 'перший тест: чи зможе тімлід сам побудувати правило з розгалуженням?',

    /* Care App */
    'Lists, statuses and step-by-step tasks — designed to read at a glance on a phone.': 'Списки, статуси й покрокові задачі, які зчитуються з одного погляду на екрані телефона.',
    'Flows · UI · Dev specs': 'Сценарії · UI · Специфікації для розробки',
    'Structure · States': 'Структура · Стани',
    'From sign-in to a finished task — 402 × 874': 'Від входу до виконаної задачі — 402 × 874',
    'From sign-in to a finished task': 'Від входу до виконаної задачі',
    'Care App is a mobile app built on an existing UI kit. I worked on its structure and screens — from the first sign-in to the last step of a task.':
      'Care App — мобільний застосунок, побудований на наявному UI-кіті. Я працював над його структурою та екранами — від першого входу до останнього кроку задачі.',
    'I mapped the flows, designed each screen with all of its states — empty, error, no results, confirmations — and prepared the specs for development.':
      'Я вибудував сценарії, спроєктував кожен екран з усіма станами — порожнім, помилкою, «нічого не знайдено», підтвердженнями — і підготував специфікації для розробки.',
    'My Rota — list, filters, empty': 'My Rota — список, фільтри, порожній стан',
    'Visit — one button, three states': 'Візит — одна кнопка, три стани',
    'Notifications — swipe and delete': 'Сповіщення — свайп і видалення',
    'Many small, similar items — and each one has a status, a time and a next step. On a phone screen it all competes for attention.':
      'Багато дрібних схожих елементів, і в кожного є статус, час і наступний крок. На екрані телефона все це змагається за увагу.',
    'Statuses': 'Статуси',
    'every item is scheduled, started, ongoing or done — and has to say so at a glance': 'кожен елемент запланований, розпочатий, у процесі або завершений — і це має бути видно одразу',
    'Steps': 'Кроки',
    'a task isn’t finished until each part of it is confirmed': 'задачу не завершено, доки не підтверджено кожну її частину',
    'States': 'Стани',
    'empty lists, errors, no results and confirmations each need a screen': 'порожні списки, помилки, «нічого не знайдено» й підтвердження — кожному потрібен свій екран',
    'My Rota — filters': 'My Rota — фільтри',
    'My Rota — empty state': 'My Rota — порожній стан',
    'One pattern everywhere: a card with a status chip, and a single primary button that always names the next step.': 'Один патерн усюди: картка з чипом статусу й одна основна кнопка, яка завжди називає наступний крок.',
    '<span class="meta">01</span>Status chips with their own colour on every card and in every header': '<span class="meta">01</span>Чипи статусів із власним кольором на кожній картці й у кожній шапці',
    '<span class="meta">02</span>One bottom action that changes with the status — Approve, Start visit, Finish visit': '<span class="meta">02</span>Одна дія внизу, яка змінюється разом зі статусом: Approve, Start visit, Finish visit',
    '<span class="meta">03</span>Details, Medication and Care tasks as tabs, each split into Ongoing and Completed': '<span class="meta">03</span>Details, Medication і Care tasks — окремі вкладки, кожна поділена на Ongoing і Completed',
    'Completing a task': 'Як виконується задача',
    'Task — from open to complete': 'Задача — від відкриття до завершення',
    'The task on top': 'Задача нагорі',
    'Name, dose and time stay at the top of the screen.': 'Назва, дозування й час завжди вгорі екрана.',
    'Instructions first': 'Спершу інструкції',
    'Quantity, timing and route are read before anything is asked.': 'Кількість, час і спосіб прийому видно раніше, ніж застосунок щось запитає.',
    'A status from a short list': 'Статус із короткого списку',
    'Taken, Not taken, Destroyed — a choice, not free typing.': 'Taken, Not taken, Destroyed — вибір, а не введення тексту.',
    'Amount in one tap': 'Кількість в один тап',
    'None, Half or All as a segmented control.': 'None, Half або All — сегментований перемикач.',
    'Complete unlocks last': 'Complete — наостанок',
    'The button stays disabled until the required fields are set.': 'Кнопка неактивна, доки не заповнено обовʼязкові поля.',
    'One screen, one job': 'Один екран — одна задача',
    'Everything for this step and nothing else — then back to the list.': 'Усе для цього кроку й нічого зайвого, а потім — назад до списку.',
    'Card — details': 'Картка — деталі',
    'Card — everything on one scroll': 'Картка — усе в одному скролі',
    'Details grouped into short labelled rows, chips for what must not be missed, and the next action pinned to the bottom.': 'Деталі згруповані в короткі підписані рядки, чипи виділяють те, що не можна пропустити, а наступна дія закріплена внизу.',
    'Notifications — swipe, delete, confirm': 'Сповіщення — свайп, видалення, підтвердження',
    'Notifications — act without opening': 'Сповіщення — дія без відкриття',
    'Each type has its own icon and colour; a swipe reveals View details and Delete, and a toast confirms what happened.': 'Кожен тип має власну іконку й колір. Свайп відкриває View details і Delete, а тост підтверджує, що сталося.',
    'Profile — accounts and log out': 'Профіль — акаунти й вихід',
    'Profile — switch without signing out': 'Профіль — перемикання без виходу',
    'Accounts sit in a dropdown in the header; log out always asks first.': 'Акаунти — у випадному списку в шапці, а перед виходом застосунок завжди перепитує.',
    'Card — medication tab': 'Картка — вкладка ліків',
    'Card — care tasks tab': 'Картка — вкладка задач догляду',
    'Sign in': 'Вхід',
    'Email · Password · Errors': 'Email · Пароль · Помилки',
    'My Rota': 'My Rota',
    'List · Search · Filters · Empty': 'Список · Пошук · Фільтри · Порожній стан',
    'Visit': 'Візит',
    'Approve · Start · Finish': 'Підтвердження · Початок · Завершення',
    'Tasks': 'Задачі',
    'Medication · Care · Notes': 'Ліки · Догляд · Нотатки',
    'Update · New · Critical · Delete': 'Оновлення · Нові · Критичні · Видалення',
    'Support · Accounts · Log out': 'Підтримка · Акаунти · Вихід',
    'White cards with a thin border keep long lists calm; colour is reserved for status and for the one action that matters.': 'Білі картки з тонкою рамкою роблять довгі списки спокійними, а колір лишається тільки для статусів і для однієї важливої дії.',
    'Six flows from sign-in to profile, every state drawn, built on the existing UI kit and handed over with specs.': 'Шість сценаріїв від входу до профілю, усі стани намальовані, усе зібрано на наявному UI-кіті й передано в розробку зі специфікаціями.',
    '6 flows': '6 сценаріїв',
    'sign in, rota, visit, tasks, notifications, profile': 'вхід, розклад, візит, задачі, сповіщення, профіль',
    'Every state': 'Усі стани',
    'empty, error, no results and confirm screens for each flow': 'порожні, помилки, «нічого не знайдено» й підтвердження для кожного сценарію',
    '1 kit': '1 UI-кіт',
    'screens built from the existing UI kit’s components': 'екрани зібрані з компонентів наявного UI-кіта',
    'Dev specs': 'Специфікації',
    'flows and states annotated for the hand-off': 'сценарії й стани описані для передачі в розробку',

    /* Shift */
    'Finding a garage, booking a slot and getting the car back — without a single phone call.': 'Знайти СТО, записатися на зручний час і забрати авто — без жодного дзвінка.',
    'Booking · Trust': 'Бронювання · Довіра',
    'Find, book, follow, save — 402 × 874': 'Знайти, записатися, стежити, зберегти — 402 × 874',
    'Find, book, follow, save': 'Знайти, записатися, стежити, зберегти',
    'Shift is a car service app: find a garage nearby, compare services and reviews, book a time, and follow the car through the work until it is ready for pickup.':
      'Shift — застосунок для обслуговування авто: знайти СТО поблизу, порівняти послуги й відгуки, записатися на зручний час і стежити за ремонтом, доки авто не буде готове.',
    'I designed it end to end — reviewing how car service and booking apps work today, defining the structure and key flows, and designing the UI and the components behind it.':
      'Я спроєктував його від початку до кінця: проаналізував, як сьогодні працюють застосунки автосервісів і бронювання, визначив структуру й ключові сценарії, розробив інтерфейс і компоненти.',
    'First launch': 'Перший запуск',
    'Pick a service — book': 'Вибір послуги — запис',
    'Map — widen the search radius': 'Мапа — збільшення радіуса пошуку',
    'Booking a car service still means calling around, getting a vague price and waiting for a call back to learn the car is ready.':
      'Щоб записати авто на сервіс, досі треба обдзвонювати СТО, отримувати приблизну ціну й чекати дзвінка, щоб дізнатися, що машина готова.',
    'Phone calls': 'Дзвінки',
    'to find a free slot, a price and the right specialist': 'щоб знайти вільний час, дізнатися ціну й потрібного спеціаліста',
    'Vague price': 'Приблизна ціна',
    'the real cost shows up only when the work is done': 'реальна вартість стає відомою лише після ремонту',
    'No status': 'Без статусу',
    'once the keys are handed over, the car disappears': 'щойно ключі передано, авто ніби зникає',
    'Map — search radius': 'Мапа — радіус пошуку',
    'Filter — service, brand, price': 'Фільтр — послуга, марка, ціна',
    'Show the price and the time before booking, and the car’s status after — so there is nothing left to call about.': 'Показати ціну й час до запису, а статус авто — після, щоб не лишалося приводу дзвонити.',
    '<span class="meta">01</span>Services with a price and duration on every row, the total updated as you pick': '<span class="meta">01</span>Ціна й тривалість у кожному рядку послуги, а загальна сума оновлюється під час вибору',
    '<span class="meta">02</span>A day and a free time slot in one screen — taken slots greyed out': '<span class="meta">02</span>День і вільний час на одному екрані — зайнятий час позначено сірим',
    '<span class="meta">03</span>Live status from accepted to ready, and every part listed with its price at the end': '<span class="meta">03</span>Живий статус від «прийнято» до «готово», а наприкінці — кожна деталь із ціною',
    'From a booking to a finished job': 'Від запису до завершеного ремонту',
    'Book service · Work completed': 'Запис · Роботу завершено',
    'What you’re booking': 'Що ви бронюєте',
    'Services, garage and the estimate on top — Change is one tap away.': 'Послуги, СТО й оцінка вартості нагорі — змінити можна в один тап.',
    'Pick a day': 'Вибір дня',
    'A month at a glance; past days are greyed out.': 'Увесь місяць одним поглядом, минулі дні позначено сірим.',
    'Only free slots': 'Тільки вільний час',
    'Taken times can’t be picked, so there is no back-and-forth.': 'Зайнятий час вибрати не можна, тож нічого не доводиться узгоджувати.',
    'Your details last': 'Ваші дані — наприкінці',
    'Prefilled from the account — check, then confirm.': 'Підтягуються з акаунта: перевірити й підтвердити.',
    'Follow the car': 'Стежте за авто',
    'Accepted, in progress, quality check, ready — the status moves on its own.': 'Прийнято, у роботі, перевірка якості, готово — статус оновлюється сам.',
    'Every part on the bill': 'Кожна деталь у рахунку',
    'The work and each part come with a price, matching the estimate.': 'Робота й кожна деталь — із ціною, яка збігається з оцінкою.',
    'Repair shop — services, reviews, about': 'СТО — послуги, відгуки, про сервіс',
    'Repair shop — decide on one page': 'СТО — рішення на одній сторінці',
    'Services with prices, ratings broken down by stars and the shop’s story sit under three tabs on the same page.': 'Послуги з цінами, рейтинг із розбивкою за зірками та історія сервісу — у трьох вкладках на одній сторінці.',
    'Favourite — saved and collections': 'Обране — збережені й добірки',
    'Favourite — garages by city': 'Обране — СТО за містами',
    'Saved garages grouped by where they are, and collections for trips — useful when the car breaks down away from home.': 'Збережені СТО згруповані за розташуванням, а добірки — для поїздок: стане в пригоді, якщо авто зламається далеко від дому.',
    'Work completed': 'Роботу завершено',
    'Intro · Sign in': 'Вступ · Вхід',
    'Map · Radius · Filters': 'Мапа · Радіус · Фільтри',
    'Repair shop': 'СТО',
    'Services · Reviews · About': 'Послуги · Відгуки · Про сервіс',
    'Services · Date · Time · Details': 'Послуги · Дата · Час · Дані',
    'Tracking': 'Відстеження',
    'Accepted · In progress · Check · Ready': 'Прийнято · У роботі · Перевірка · Готово',
    'Favourite': 'Обране',
    'Saved · Collections': 'Збережені · Добірки',
    'A white, quiet UI with one red for the next action and the chosen option; yellow only for ratings, green only for what is done.': 'Білий спокійний інтерфейс: червоний — лише для наступної дії та вибраного варіанта, жовтий — тільки для рейтингів, зелений — тільки для завершеного.',
    'From a garage nearby to a booked slot in three taps, a live status while the car is away, and a bill that matches the estimate.': 'Від СТО поблизу до запису за три тапи, живий статус, поки авто на ремонті, і рахунок, що збігається з оцінкою.',
    'from a garage page to a booked slot': 'від сторінки СТО до запису',
    '0 calls': '0 дзвінків',
    'needed to book, check status or learn the price': 'потрібно, щоб записатися, дізнатися статус чи ціну',
    'difference between estimate and final bill': 'різниці між оцінкою й фінальним рахунком',
    'of repeat bookings start from Favourite': 'повторних записів починаються з Обраного',

    /* Nomad OS */
    'Power, water and gas of a camper on one screen — so life off-grid doesn’t start with guessing.': 'Електрика, вода й газ кемпера на одному екрані — щоб автономне життя не починалося з вгадування.',
    'Monitoring · Alerts': 'Моніторинг · Сповіщення',
    'Onboarding to dashboard — 402 × 874': 'Від онбордингу до дашборду — 402 × 874',
    'From the first launch to the dashboard': 'Від першого запуску до дашборду',
    'Nomad OS is a companion app for people who live and travel in a camper: it pairs with the van’s systems — solar, battery, water, propane, Starlink — shows their state at a glance and warns before something runs out.':
      'Nomad OS — застосунок-компаньйон для тих, хто живе й подорожує в кемпері. Він підключається до систем автобудинку — сонячних панелей, акумулятора, води, пропану, Starlink, — показує їхній стан одним поглядом і попереджає, перш ніж щось закінчиться.',
    'I designed it end to end — reviewing how van and RV monitoring apps work today, defining the structure and key flows, and designing the dark UI and the components behind it.':
      'Я спроєктував його від початку до кінця: проаналізував, як працюють сучасні застосунки для моніторингу кемперів, визначив структуру й ключові сценарії, розробив темний інтерфейс і компоненти.',
    'Resources — one tap per tab': 'Ресурси — один тап на вкладку',
    'Devices & alerts': 'Пристрої й сповіщення',
    'In a camper every system has its own box and its own display — and you usually find out the water or gas is gone when it’s already gone.':
      'У кемпері кожна система має власний блок і власний дисплей — і про те, що закінчилися вода чи газ, зазвичай дізнаються, коли їх уже немає.',
    '4 systems': '4 системи',
    'power, water, propane and internet — each read in a different place': 'електрика, вода, пропан та інтернет — кожну перевіряють у різному місці',
    'No warning': 'Без попереджень',
    'tanks and batteries run out without a heads-up': 'баки й акумулятори спорожнюються раптово',
    'Hard setup': 'Складне налаштування',
    'pairing devices means manuals and model numbers': 'щоб підключити пристрій, потрібні інструкції й номери моделей',
    'Pairing — add a device or scan a QR': 'Підключення — додати пристрій або сканувати QR',
    'Alerts — the fix on the card': 'Сповіщення — рішення прямо на картці',
    'Show the whole van as one set of levels — and interrupt only when something needs action.': 'Показати весь кемпер як один набір рівнів — і турбувати лише тоді, коли треба діяти.',
    '<span class="meta">01</span>Four resources as one row of colour-coded levels on the dashboard': '<span class="meta">01</span>Чотири ресурси — один ряд кольорових рівнів на дашборді',
    '<span class="meta">02</span>The same detail view for each: level, time remaining, usage over the day': '<span class="meta">02</span>Однаковий детальний екран для кожного: рівень, на скільки вистачить, споживання за день',
    '<span class="meta">03</span>Alerts sorted by severity, with the fix on the card — refill, reduce loads, reconnect': '<span class="meta">03</span>Сповіщення відсортовані за критичністю, а рішення — прямо на картці: долити, зменшити навантаження, перепідключити',
    'Three resources, one way to read them': 'Три ресурси — один спосіб їх читати',
    'Productivity — electricity · water · propane': 'Споживання — електрика · вода · пропан',
    'Three tabs, one layout': 'Три вкладки — один макет',
    'Electricity, water and propane share one screen — learn it once, read all three.': 'Електрика, вода й пропан мають однаковий екран: розібралися один раз — читаєте всі три.',
    'Power, as a flow': 'Енергія як потік',
    'Solar in at the top, the battery in the middle, inverter, loads and shore power around it.': 'Сонячні панелі вгорі, акумулятор посередині, а навколо — інвертор, споживачі й зовнішнє живлення.',
    'Water: what’s left': 'Вода: скільки лишилося',
    'One tap on Water — 84 L remaining, the level as a big number.': 'Один тап на Water — лишилося 84 л, рівень показано великою цифрою.',
    'Water: when it goes': 'Вода: коли витрачається',
    'Usage through the day shows when the tank drains fastest.': 'Графік споживання за день показує, коли бак порожніє найшвидше.',
    'Propane: the same view': 'Пропан: той самий вигляд',
    '13 kg remaining, 65% — read exactly like water.': 'Лишилося 13 кг, 65% — читається так само, як вода.',
    'How long it lasts': 'На скільки вистачить',
    'Every tab ends with the time remaining at today’s rate.': 'Кожна вкладка закінчується прогнозом: на скільки вистачить за сьогоднішнього споживання.',
    'Dashboard — and the tab bar': 'Дашборд і таббар',
    'Dashboard — the van at a glance': 'Дашборд — увесь кемпер одним поглядом',
    'Power mode, the four resource levels and the air inside on one screen; the tab bar leads to usage, devices and the map.': 'Режим живлення, рівні чотирьох ресурсів і повітря всередині — на одному екрані, а таббар веде до споживання, пристроїв і мапи.',
    'Pairing — scan to connect': 'Підключення — скануйте QR',
    'Pairing — from empty to eight devices': 'Підключення — від порожнього списку до восьми пристроїв',
    'An empty van starts with a list of common devices and one QR scan; once paired, each system reports its status on its own card.': 'Порожній кемпер починається зі списку поширених пристроїв і одного сканування QR. Після підключення кожна система показує свій стан на власній картці.',
    'Map — hook-ups, internet, power': 'Мапа — підключення, інтернет, електрика',
    'Productivity — water': 'Споживання — вода',
    'Intro · Language · Pair devices': 'Вступ · Мова · Підключення пристроїв',
    'Power mode · Resources · Air': 'Режим живлення · Ресурси · Повітря',
    'Productivity': 'Споживання',
    'Electricity · Water · Propane': 'Електрика · Вода · Пропан',
    'Starlink · Solar · Pump · Battery': 'Starlink · Сонячні панелі · Насос · Акумулятор',
    'Camping · Internet · Electricity': 'Кемпінги · Інтернет · Електрика',
    'Critical · Warning · Error': 'Критичні · Попередження · Помилки',
    'A dark UI that’s easy on the eyes at night in the van; each resource keeps its own colour everywhere, and orange is saved for the next action.': 'Темний інтерфейс не втомлює очі вночі в кемпері. Кожен ресурс усюди має свій колір, а помаранчевий залишено для наступної дії.',
    'One app for the van’s power, water, gas and internet — levels at a glance, the day’s usage per resource, and alerts that come with the fix.': 'Один застосунок для електрики, води, газу й інтернету в кемпері: рівні одним поглядом, денне споживання кожного ресурсу й сповіщення, які одразу пропонують рішення.',
    '&lt; 2 min': '&lt; 2 хв', '< 2 min': '&lt; 2 хв',
    'to pair the first device': 'щоб підключити перший пристрій',
    '1 screen': '1 екран',
    'for every resource level': 'для рівнів усіх ресурсів',
    'warning before a tank or battery runs out': 'попередження, перш ніж бак чи акумулятор спорожніє',
    'of alerts resolved from the card itself': 'сповіщень розвʼязують прямо з картки'
  };
  /* CV */
  Object.assign(D, {
    'CV actions': 'Дії з резюме',
    '<span class="ic" aria-hidden="true">←</span>Back<kbd>Esc</kbd>': '<span class="ic" aria-hidden="true">←</span>Назад<kbd>Esc</kbd>',
    'Denys Surmyak · CV': 'Денис Сурмяк · Резюме',
    'Download PDF<span class="ic" aria-hidden="true">↓</span>': 'PDF англійською<span class="ic" aria-hidden="true">↓</span>',
    'CV · 1 page': 'Резюме · 1 сторінка',
    'Denys Surmyak': 'Денис Сурмяк',
    'UX/UI Designer': 'UX/UI дизайнер',
    'Ukraine · Lviv': 'Україна · Львів',
    'Product designer for web and mobile. I think in terms of the product, not just screens — the problem, the logic behind it, user scenarios and edge cases — and turn complex requirements into clear structure and UI, through to developer handoff.':
      'Продуктовий дизайнер вебу й мобільних застосунків. Мислю продуктом, а не окремими екранами: проблема, логіка за нею, сценарії користувачів і крайні випадки. Перетворюю складні вимоги на зрозумілу структуру й інтерфейс — аж до передачі в розробку.',
    'Education': 'Освіта',
    'Ivan Franko National University of Lviv': 'Львівський національний університет імені Івана Франка',
    'Bachelor’s degree,<br>Management and Administration<br>2019 – 2023': 'Бакалавр,<br>управління та адміністрування<br>2019 – 2023',
    'Skills': 'Навички',
    'Product &amp; UX': 'Продукт і UX', 'Product & UX': 'Продукт і UX',
    'Problem framing, UX research &amp; audit, information architecture, user flows, developer specs': 'Формулювання проблеми, UX-дослідження й аудит, інформаційна архітектура, user flows, специфікації для розробки',
    'Problem framing, UX research & audit, information architecture, user flows, developer specs': 'Формулювання проблеми, UX-дослідження й аудит, інформаційна архітектура, user flows, специфікації для розробки',
    'Design systems, dashboards &amp; data, interactive prototypes': 'Дизайн-системи, дашборди й робота з даними, інтерактивні прототипи',
    'Design systems, dashboards & data, interactive prototypes': 'Дизайн-системи, дашборди й робота з даними, інтерактивні прототипи',
    'Tools': 'Інструменти',
    'AI workflow': 'AI у роботі',
    'I use AI in my everyday process — to speed up research and analysis and to turn my designs into working prototypes.': 'Щодня використовую AI в роботі: щоб пришвидшити дослідження й аналіз і перетворювати макети на робочі прототипи.',
    'Languages': 'Мови',
    'Ukrainian — native<br>English — B2<br>German — A2<br>Polish — A2': 'Українська — рідна<br>Англійська — B2<br>Німецька — A2<br>Польська — A2',
    'Experience': 'Досвід роботи',
    'Jul 2026 – Dec 2026 · 6 months': 'липень 2026 – грудень 2026 · 6 міс.',
    'Jan 2026 – Jul 2026 · 7 months': 'січень 2026 – липень 2026 · 7 міс.',
    'Jul 2025 – Dec 2025 · 6 months': 'липень 2025 – грудень 2025 · 6 міс.',
    'UX/UI Designer <span>Design agency building client products and MVPs</span>': 'UX/UI дизайнер <span>Дизайн-агенція, що створює продукти й MVP для клієнтів</span>',
    'Owned design tasks on client products from the problem to developer handoff, across web and mobile.': 'Вів дизайн-задачі в клієнтських продуктах — від проблеми до передачі в розробку, у вебі та мобайлі.',
    'Turned complex product requirements into clear logic, information architecture and UI.': 'Перетворював складні продуктові вимоги на зрозумілу логіку, інформаційну архітектуру й інтерфейс.',
    'Contributed to products shipped as MVPs to validate demand and support fundraising.': 'Працював над продуктами, які запускали як MVP, щоб перевірити попит і залучити інвестиції.',
    'UX/UI Designer <span>UK-based IT company delivering web products — design, frontend and backend</span>': 'UX/UI дизайнер <span>IT-компанія з Великої Британії, що створює вебпродукти: дизайн, фронтенд і бекенд</span>',
    'Designed a CRM and the company’s corporate website.': 'Спроєктував CRM і корпоративний сайт компанії.',
    'Self-employed': 'Самостійна практика',
    'UX/UI Designer <span>Self-directed learning and personal projects</span>': 'UX/UI дизайнер <span>Самонавчання й власні проєкти</span>',
    'Studied UX/UI and product design and practised it on my own concept projects.': 'Вивчав UX/UI і продуктовий дизайн та застосовував знання у власних концептах.',
    'Worked through the full process on each project: problem, research, user flows, information architecture, UI.': 'На кожному проєкті проходив увесь процес: проблема, дослідження, user flows, інформаційна архітектура, UI.',
    'Built interactive prototypes in Figma and a consistent component library.': 'Створював інтерактивні прототипи у Figma й цілісну бібліотеку компонентів.',
    'Finance Platform': 'Фінансова платформа',
    'Web &amp; mobile': 'Веб і мобайл', 'Web & mobile': 'Веб і мобайл',
    'Shaped the product logic and information architecture — how data is structured, connected and explained to the user. Designed the main dashboard and data views, used research to ground the structure, and built interactive prototypes to check key flows.':
      'Сформував логіку продукту й інформаційну архітектуру: як дані структуровані, повʼязані між собою й пояснені користувачеві. Спроєктував головний дашборд і екрани з даними, будував структуру на основі досліджень і створював інтерактивні прототипи, щоб перевірити ключові сценарії.',
    'Mobile': 'Мобайл',
    'Designed key mobile flows and screens from a clear client brief, working within the existing UI kit to keep the product consistent. Prepared detailed specs so developers could build without guesswork.':
      'Спроєктував ключові мобільні сценарії й екрани за чітким брифом клієнта, працюючи в межах наявного UI-кіта, щоб продукт лишався цілісним. Підготував детальні специфікації, щоб розробники могли реалізувати все без здогадок.',
    'Web': 'Веб',
    'Designed the core flows and screens, plus a set of reusable components so new sections could be added consistently.': 'Спроєктував основні сценарії й екрани, а також набір компонентів для повторного використання, щоб нові розділи додавалися в тому самому стилі.',
    'Corporate website': 'Корпоративний сайт',
    'Planned the page structure and content hierarchy, then took it from wireframes to the final UI.': 'Спланував структуру сторінок та ієрархію контенту, а потім довів сайт від вайрфреймів до фінального UI.',
    'Personal concepts': 'Власні концепти',
    'SaaS, dashboard, AI and mobile concepts — full cycle on each, from research to prototype.': 'Концепти SaaS, дашбордів, AI та мобільних застосунків — повний цикл на кожному, від дослідження до прототипу.'
  });
  // alt texts and aria-labels (not visible, read by screen readers)
  Object.assign(D, {
    'Sitemap': 'Карта сайту', 'Previous project': 'Попередній проєкт', 'Next project': 'Наступний проєкт',
    'Travelers: each tap on plus adds a person, each tap on minus removes one': 'Мандрівники: кожен тап на плюс додає людину, на мінус — прибирає',
    'Trip mood picker with Sea selected': 'Вибір настрою подорожі, вибрано «Море»',
    'Flexible dates: months and trip length': 'Гнучкі дати: місяці й тривалість подорожі',
    'Day-by-day trip plan for Tenerife': 'План подорожі на Тенерифе по днях',
    'Trip detail: illustrated island map, places and trip facts': 'Деталі подорожі: ілюстрована мапа острова, місця й факти про поїздку',
    'Explore: next trip, new search, moods and ideas': 'Огляд: наступна подорож, новий пошук, настрої та ідеї',
    'Upcoming trip with boarding pass and checklist': 'Майбутня подорож із посадковим талоном і чек-листом',
    'Saved trips grid': 'Сітка збережених подорожей',
    'Travel passport with stamps and stats': 'Тревел-паспорт із марками й статистикою',
    'Project board with Critical, Focus, Routine and Backlog lanes': 'Дошка проєкту з колонками Critical, Focus, Routine і Backlog',
    'Task list with a task expanded': 'Список задач із розгорнутою задачею',
    'Metric explore view': 'Детальний розбір метрики',
    'Invite members dialog': 'Вікно запрошення учасників',
    'Board with filters open': 'Дошка з відкритими фільтрами',
    'Integrations settings': 'Налаштування інтеграцій',
    'Visit screen with a status-driven bottom button': 'Екран візиту з нижньою кнопкою, що залежить від статусу',
    'Filters sheet with support type and time of day': 'Фільтри за типом підтримки й часом доби',
    'Empty list with an illustration and a short note': 'Порожній список з ілюстрацією й коротким поясненням',
    'A task screen: instructions, status, amount and notes': 'Екран задачі: інструкції, статус, кількість і нотатки',
    'Details card: personal info, sensitivities and contacts': 'Картка деталей: особисті дані, чутливості й контакти',
    'Notifications list': 'Список сповіщень', 'Profile screen': 'Екран профілю',
    'Medication tab with ongoing and completed items': 'Вкладка ліків з поточними й виконаними пунктами',
    'Care tasks tab with ongoing and completed items': 'Вкладка задач догляду з поточними й виконаними пунктами',
    'Repair shop services list': 'Список послуг СТО',
    'Map: dragging the search radius from 2 to 3.5 km brings more garages in': 'Мапа: якщо збільшити радіус пошуку з 2 до 3,5 км, зʼявляється більше СТО',
    'Map with garages around and a search radius': 'Мапа з СТО поруч і радіусом пошуку',
    'Filter sheet with service type, brand and price': 'Фільтр за типом послуги, маркою й ціною',
    'Book service: selected services, date and time': 'Запис: вибрані послуги, дата й час',
    'Repair shop page with Services, Reviews and About tabs': 'Сторінка СТО з вкладками послуг, відгуків і опису',
    'Saved garages grouped by city': 'Збережені СТО, згруповані за містами',
    'Sign in with email, Google or Apple': 'Вхід через email, Google або Apple',
    'Work completed with status, work performed and parts': 'Завершений ремонт: статус, виконані роботи й деталі',
    'Electricity, water and propane tabs': 'Вкладки електрики, води й пропану',
    'Pairing screen with Starlink, water pump and solar panels': 'Екран підключення зі Starlink, насосом і сонячними панелями',
    'Notifications sorted by severity with actions': 'Сповіщення, відсортовані за критичністю, з діями',
    'Dashboard with power mode, resource levels and air quality': 'Дашборд із режимом живлення, рівнями ресурсів і якістю повітря',
    'Pairing screen with a Scan QR Code button': 'Екран підключення з кнопкою сканування QR-коду',
    'Map: panning and zooming, more places appear': 'Мапа: під час переміщення й масштабування зʼявляється більше місць',
    'Map with camping, internet and electricity points': 'Мапа з кемпінгами, точками інтернету й електрики',
    'Water level and usage over time': 'Рівень води й споживання з часом'
  });
  // patterns for strings that carry a number or a name
  const R = [
    [/^(.+) — case study$/, (m, n) => `${n} — кейс`],
    [/^Project (\d+)$/, (m, n) => `Проєкт ${n}`],
    [/^Case (\d+) \/ (\d+) — (.+)$/, (m, a, b, n) => `Кейс ${a} / ${b} — ${n}`],
    [/^Case (\d+) — (.+)$/, (m, a, s) => `Кейс ${a} — ${D[s] || s}`]
  ];

  const norm = s => s.replace(/\s+/g, ' ').trim();
  const SKIP = /^(SCRIPT|STYLE|SVG|CANVAS|NOSCRIPT|IMG|VIDEO|TEMPLATE)$/;
  function walk(el) {
    for (const c of el.children) {
      if (SKIP.test(c.tagName) || c.dataset.i18n) continue;
      const h = norm(c.innerHTML);
      let v = D[h];
      if (v == null && !c.children.length) {
        const t = norm(c.textContent); v = D[t];
        if (v == null) for (const [re, f] of R) if (re.test(t)) { v = t.replace(re, f); break; }
      }
      if (v != null) { if (v !== h) c.innerHTML = v; c.dataset.i18n = '1'; continue; }
      // text next to an icon (<svg>/<img> + words): translate just the words
      for (const n of c.childNodes) if (n.nodeType === 3) {
        const t = norm(n.textContent), w = t && D[t];
        if (w != null && !/</.test(w)) n.textContent = n.textContent.replace(t, w);
      }
      walk(c);
    }
  }

  /* language switch in the case header: [EN|UA] next to "Let's talk" */
  function mountSwitch() {
    const wrap = document.querySelector('.bar .wrap') || document.querySelector('nav.tool'), talk = wrap?.querySelector('.btn.primary');
    if (!wrap || !talk || wrap.querySelector('.lang')) return;
    const box = document.createElement('div'); box.className = 'bar-r';
    box.innerHTML = '<div class="lang" role="group" aria-label="Language / Мова"><button type="button" data-lang="en" lang="en" title="English">EN</button><button type="button" data-lang="uk" lang="uk" title="Українська">UA</button></div>';
    talk.replaceWith(box); box.appendChild(talk);
    box.querySelectorAll('.lang button').forEach(b => {
      const on = b.dataset.lang === l; b.setAttribute('aria-pressed', on);
      b.addEventListener('click', () => { if (!on) switchTo(b.dataset.lang); });
    });
  }
  function veil(full) {
    const G = 24, cols = Math.ceil(innerWidth / G), rows = Math.ceil(innerHeight / G);
    const cv = document.createElement('canvas'); cv.width = cols; cv.height = rows; cv.className = 'lang-veil';
    document.body.appendChild(cv);
    const v = cv.getContext('2d'), g = v.createLinearGradient(0, 0, 0, rows);
    g.addColorStop(0, '#2f6bbd'); g.addColorStop(1, '#5b97dc'); v.fillStyle = g;
    if (full) v.fillRect(0, 0, cols, rows);
    return { cv, v, cols, rows };
  }
  function switchTo(lang) {
    try { localStorage.setItem('lang', lang); sessionStorage.setItem('langFx', String(scrollY)); } catch (e) {}
    const go = () => { const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.href); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
    const { v, cols, rows } = veil(false);
    const list = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) list.push([c, r, (1 - r / rows) * .5 + Math.random() * .5]);
    const t0 = performance.now(), D2 = 380;
    (function st(now) { const k = (now - t0) / D2; for (const [c, r, t] of list) if (t <= k) v.fillRect(c, r, 1, 1); k < 1 ? requestAnimationFrame(st) : setTimeout(go, 60); })(t0);
  }
  function revealAfterSwitch() {
    let y = null; try { y = sessionStorage.getItem('langFx'); sessionStorage.removeItem('langFx'); } catch (e) {}
    if (y === null) return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const { cv, v, cols, rows } = veil(true);
    addEventListener('load', () => {
      scrollTo(0, +y || 0);
      const list = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) list.push([c, r, r / rows * .6 + Math.random() * .4]);
      setTimeout(() => {
        const t0 = performance.now(), D2 = 560;
        (function st(now) { const k = (now - t0) / D2; v.clearRect(0, 0, cols, rows); for (const [c, r, t] of list) if (t > k) v.fillRect(c, r, 1, 1); k < 1 ? requestAnimationFrame(st) : cv.remove(); })(t0);
      }, 120);
    }, { once: true });
  }
  // coming back through the browser's back button after switching on another page: reload in the chosen language
  addEventListener('pageshow', e => { if (!e.persisted) return; let s = null; try { s = localStorage.getItem('lang'); } catch (x) {} if (s && s !== l) location.reload(); });

  window.I18N = {
    apply() {
      if (!document.body.dataset.i18nInit) { document.body.dataset.i18nInit = '1'; revealAfterSwitch(); mountSwitch(); }
      if (l !== 'uk') return;
      document.title = document.title.replace('Case study', 'Кейс').replace(/^CV —/, 'Резюме —').replace('Denys Surmyak', 'Денис Сурмяк');
      walk(document.body);
      // screen-reader labels and tooltips use the same dictionary
      document.querySelectorAll('[aria-label], [title], img[alt]').forEach(el => {
        for (const a of ['aria-label', 'title', 'alt']) {
          const t = el.getAttribute(a); if (!t) continue;
          const k = norm(t); let v = D[k];
          if (v == null) for (const [re, f] of R) if (re.test(k)) { v = k.replace(re, f); break; }
          if (v != null) el.setAttribute(a, v.replace(/<[^>]+>/g, ''));
        }
      });
    }
  };
})();
