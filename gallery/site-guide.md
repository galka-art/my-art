---
title: Как устроен этот сайт
subtitle: Живой гайд по созданию арт-галереи на Jupyter Book 2 и MyST
label: site-guide
description: Пошаговый гайд по созданию онлайн-галереи на Jupyter Book 2 и MyST — структура залов, лайтбокс, оптимизация WebP и два хостинга.
thumbnail: null
subject: Технический гайд
venue: GitHub & GitVerse Pages
authors:
  - name: Galka Art
    url: https://galka-art.github.io/my-art/
    github: galka-art
    email: sgala178@gmail.com
    corresponding: true
  - name: Alex Smile
    url: https://magus1968.github.io/learning-sql/
    github: magus1968
site:
  outline_maxdepth: 1
---

Идея этого сайта была простой – собрать персональную онлайн-галерею акварели и чёрно-белой графики без разработки движка с нуля. За основу взяли готовый учебный проект супруга по SQL ([SQL Lab в JupyterLab](https://magus1968.github.io/learning-sql/)) на Jupyter Book 2 (`mystmd`), убрали из него аналитические инструменты и перестроили структуру под выставочные залы.

:::{div}
:class: shaded px-5 py-3 rounded-sm text-center

На этой странице – реальная история сборки: от первого сброса истории Git до публикации сразу на двух площадках и первых 27 картин на стенах.

:::

(guide-overview)=
## Коротко о маршруте

::::{grid} 1 2 2 2

:::{card} 1. Основа
Сброс шаблона, изоляция второго профиля GitHub, лёгкое окружение `art-book` и новый UUID проекта.

[К этапу 1 →](#guide-foundation)
:::

:::{card} 2. Залы и лайтбокс
Трёхступенчатая папка `gallery/`, плоские адреса страниц и разное поведение карточек.

[К этапу 2 →](#guide-architecture)
:::

:::{card} 3. Картины и два зеркала
Подготовка сканов, порог `.webp`, публикация на GitHub Pages и настройка зеркала GitVerse.

[К этапам 3 и 4 →](#guide-paintings)
:::

:::{card} 4. Витрина и порядок
Оформление `README.md`, учёт соавторства через `Co-authored-by:` и чистая локальная сборка.

[К этапу 5 →](#guide-showcase)
:::

::::

(guide-foundation)=
## 1. Подготовка основы: шаблон без лишнего багажа

Брать проверенный каркас вместо чистого листа оказалось самым быстрым решением: шаблон уже умел собирать страницы в единый сайт, подключать стили и публиковать результат через GitHub Actions. На старте оставалось отвязать копию от исходного репозитория, облегчить набор пакетов и аккуратно развести два пользовательских профиля на одном домашнем компьютере.

- **Чистый старт и свой идентификатор:** после копирования шаблона старую историю Git удалили и начали с нового корня, а в `myst.yml` сгенерировали собственный `project.id`, чтобы галерея не пересекалась со старым проектом.
- **Лёгкое окружение `art-book`:** из файла `environment.yml` убрали SQL-библиотеки и инструменты анализа данных – оставили только `python=3.12`, `jupyterlab`, `jupyter-book=2.1.6` и `jupyterlab-myst` из канала `conda-forge`.
- **Изоляция двух профилей:** для аккаунта галереи (`galka-art`) выпустили отдельный SSH-ключ и добавили алиас `github-gala`, а имя и почту автора прописали локально только в папке проекта.

:::{note}
На одном ПК работают два автора (`magus1968` и `galka-art`), поэтому глобальные команды `git config --global` и перезапись `~/.ssh/config` через `>` здесь не используются – новый профиль просто дописан в конец конфигурации без влияния на основной аккаунт.
:::

::::{dropdown} Технические детали: сброс Git, SSH-алиас и генерация UUID

Удаление старой истории и локальная привязка профиля внутри папки проекта (вместо `your_email@example.com` указать почту аккаунта GitHub):

:::{code} bash
rm -rf .git
git init
git config user.name "galka-art"
git config user.email "your_email@example.com"
:::

Отдельный SSH-ключ и изолированный алиас `github-gala` в конце `~/.ssh/config` (запись дописывается через `>>`, чтобы не затрагивать основной профиль `github.com`):

:::{code} bash
ssh-keygen -t ed25519 -C "your_email@example.com" -f ~/.ssh/id_ed25519_gala
:::

:::{code} text
Host github-gala
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_gala
    IdentitiesOnly yes
:::

Генерация нового `project.id` для `myst.yml`:

:::{code} bash
python -c "import uuid; print(uuid.uuid4())"
:::

::::

(guide-architecture)=
## 2. Устройство галереи: от фойе до комнат

Чтобы сайт ощущался именно как выставка, папку `docs/` переименовали в `gallery/` и выстроили в три уровня:

1. **Фойе (`index.md`)** – приветственный блок с кнопками входа, обложки залов и ссылка на этот гайд.
2. **Залы (`watercolor.md`, `graphics.md`, `special.md`)** – проходы к тематическим комнатам и «Особый фонд».
3. **Комнаты** – отдельные тематические страницы внутри подпапок `watercolor/` и `graphics/`.

(about-draft)=
Страницу «О художнике» (`gallery/about.md`) создали заранее, но временно закомментировали в `toc.yml`: сборка проходит без предупреждений, а заготовка ждёт своего текста.

В процессе настройки проявились две важные особенности движка `mystmd`:
- **Префиксные метки и плоские адреса:** в обоих залах есть одноимённые комнаты («Архитектура», «Пейзаж», «Санкт-Петербург»). Чтобы метки во frontmatter не конфликтовали, им добавили префикс прохода (`watercolor-spb`, `graphics-spb`). При этом URL страниц строятся от корня без вложенных папок: акварельные комнаты получили адреса `/sea`, `/landscape`, `/architecture`, `/spb`, `/venice`, а одноимённые комнаты графики – суффикс `-1` (`/architecture-1`, `/spb-1`, `/landscape-1`).
- **Разное поведение карточек:** встроенный плагин `plugins/myst-lightbox.mjs` сам решает, открывать ли страницу или запускать просмотрщик картин в зависимости от того, есть ли у карточки ссылка.

::::{tab-set}

:::{tab-item} Карточка-переход (в зале)
Используется на главной странице и в проходах (`watercolor.md`, `graphics.md`).

- В опции `:link:` указан относительный путь к `.md`-файлу комнаты (`./watercolor/sea.md`).
- При генерации HTML изображение оказывается внутри тега ссылки `<a href>`.
- Плагин `myst-lightbox.mjs` видит ссылку и **пропускает** картинку – клик переводит посетителя в нужную комнату.
:::

:::{tab-item} Карточка-картина (в комнате)
Используется на «стенах» внутри комнат (`sea.md`, `spb.md` и других).

- Опция `:link:` отсутствует – карточка содержит только картинку и подпись.
- Плагин `myst-lightbox.mjs` оборачивает изображение в `GLightbox`.
- Клик открывает работу во весь экран с увеличением (`zoomable: true`), листанием по кругу и заголовком из описания картинки (например, `![Ледоход на Неве](spb/neva-ice-drift.webp)`).
:::

::::

:::{note} Особый случай: миниатюры без увеличения
Для «Особого фонда» (`special.md`) понадобился третий режим – показывать работы только небольшими превью без зума. Чтобы не рисковать правкой плагина `plugins/myst-lightbox.mjs`, всю сетку `::::{grid}` внутри `special.md` обернули в контейнер `:::::{div}` с Tailwind-классом `:class: pointer-events-none`: клик, тап и курсор-лупа отключились прямо из Markdown.
:::

:::{important}
В опции `:link:` у карточек `:::{card}` и в роли `{button}` для переходов между страницами всегда указывайте относительный `.md`-путь (`./watercolor.md`). Синтаксис `#метка` работает только в обычных Markdown-ссылках вида `[текст](#метка)`.
:::

:::{warning}
На главной странице `index.md` каждый блок лендинга (`+++ {"kind": "split-image"}`, `+++ {"kind": "justified"}`) **обязательно должен закрываться отдельной строкой `+++`**. Если её забыть, следующие секции и сетки `::::{grid}` попадают внутрь предыдущего блока и ломают раскладку.
:::

:::::{dropdown} Примеры MyST: главная, зал и комната
:class: text-sm

1. Главная (`index.md`) – закрытый строкой `+++` блок лендинга и кнопка перехода:

:::{code} markdown
+++ {"kind": "split-image"}
Добро пожаловать в мою онлайн-галерею.

{button}`Открыть зал акварели <./watercolor.md>`

![Работа с главной страницы галереи](landing/landing.webp)
+++
:::

2. Зал (`watercolor.md`) – карточка-переход в комнату (с `:link:`):

::::{code} markdown
:::{card} Море
:link: ./watercolor/sea.md

![Море](watercolor/sea/sunset-in-sails.jpg)

Морские этюды, волна, небо и береговая линия.
:::
::::

3. Комната (`spb.md`) – карточка картины (без `:link:`, просмотр через лайтбокс):

::::{code} markdown
:::{card} Ледоход на Неве
![Ледоход на Неве](spb/neva-ice-drift.webp)

Акварель, бумага
:::
::::

:::::

:::::::{dropdown} Пример MyST: отключение зума на странице
:class: text-sm

Контейнер с Tailwind-классом `pointer-events-none` вокруг сетки (`special.md`):

::::::{code} markdown
:::::{div}
:class: pointer-events-none

::::{grid} 1 1 2 3

:::{card} Маяк в шторм
![Маяк в шторм](special/stormy-lighthouse.webp)

Акварель, бумага
:::

::::

:::::
::::::

:::::::

(guide-paintings)=
## 3. Работа с картинами: цвет, вес и порядок на стене

Картины снимаю на Samsung Galaxy S22 Ultra. В Photoshop 2017 акварель по цветам не трогаем, а к чёрно-белой графике применяем «Автоцвет» – он убирает синеватый или коричневатый оттенок телефонного снимка и возвращает чистый тон бумаги.

На старте первые 27 работ сжимали через сервис [Squoosh](https://squoosh.app/) в `.jpg`, так как `.png` сильно раздувает вес картин. В формате `.png` оставили только логотип `assets/site_logo.png` ради прозрачного фона и чётких контуров.

::::{div}
:label: guide-webp
Затем перешли на новый стандарт: свежие работы сохраняем в формат `.webp` в Photoshop 2017 с помощью плагина [`WebPShop`](https://developers.google.com/speed/webp/docs/webpshop) версии 0.3.3[^webpshop] (Quality: `75`, Compression: `Slowest`, ICC-профиль: `sRGB IEC61966-2.1`). Это позволяет заметно уменьшить вес файла без видимой потери деталей. Менять порядок работ на стене комнаты просто – достаточно переставить блоки `:::{card}` внутри сетки `::::{grid}`.

[^webpshop]: Для Photoshop 2017 лучше использовать [релиз v0.3.3](https://github.com/webmproject/WebPShop/releases/tag/v0.3.3) (`libwebp 1.2.0`), так как следующие версии `0.4.x` собирались под Photoshop 2021–2022 (SDK 2021/2022).

:::{note} Оптимальный вес и порог `mystmd`
Начиная с `1.5 МБ` (в тесте предупреждение сработало на `1.54 МБ`), сборщик `mystmd` помечает файл `.jpg` как слишком тяжёлый. Поэтому на старте ориентиром был вес **до `1 МБ`**, а при сохранении новых работ в `.webp` (`Quality: 75`) файлы укладываются в `300–600 КБ` даже без уменьшения разрешения.
:::
::::

Имена файлов картин задаются в коротком URL-формате (`kebab-case`): лаконичные английские названия без артиклей, удобные для папок и ссылок – например, `tree-reflections.webp`, без длинных SEO-хвостов вроде `tree-reflections-st-petersburg-canal.webp`.

Если сразу называть файлы правильно, переименовывать их не понадобится. Когда же уже загруженную работу всё-таки приходится переименовывать, оба действия нужно развести по разным коммитам: сначала зафиксировать `git mv` локальным коммитом, а затем заменить сам файл, чтобы Git не потерял связь с прошлой версией.

::::{dropdown} Команды: чистое переименование файла картины через `git mv`

:::{code} bash
git mv \
  gallery/watercolor/images/old-name.jpg \
  gallery/watercolor/images/new-name.jpg
git commit -m \
  "refactor(watercolor): rename painting image before optimization"
:::

::::

(guide-mirrors)=
## 4. Два хостинга: GitHub Pages и зеркало на GitVerse

Основной сайт работает на GitHub Pages, а в качестве независимого зеркала подключен GitVerse Pages. Для второго аккаунта на GitVerse в конец `~/.ssh/config` (также через `>>`) добавили отдельный ключ и алиас `gitverse-gala`, а в конфигурацию GitVerse-сборки прописали явный `BASE_URL: /my-art`.

::::{tab-set}

:::{tab-item} GitHub Pages (основной)
- **Файл сборки:** `.github/workflows/deploy.yml`.
- **Путь сайта (`BASE_URL`):** подставляется динамически из имени репозитория (`/${{ github.event.repository.name }}`), поэтому не требует ручных правок при переименовании.
- **Где включается:** **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- **Адрес и скорость:** `https://galka-art.github.io/my-art/`, развёртывание обычно занимает меньше минуты (~55 с в контрольном прогоне: `build` 24 с, `deploy` 22 с и ~9 с на служебные шаги).
:::

:::{tab-item} GitVerse Pages (зеркало)
- **Файл сборки:** `.gitverse/workflows/deploy.yaml`.
- **Путь сайта (`BASE_URL`):** задан явно как `/my-art`.
- **Где включается:** настройки скрыты справа за иконкой `⋮` – нужно включить **Страницы (`Источник → Воркфлоу`)** и **CI/CD** с приоритетом `.gitverse/workflows`.
- **Адрес и скорость:** `https://galka-art.gitverse.site/my-art/`, обычное развёртывание занимает около 5 минут – примерно в 5 раз дольше GitHub (в контрольном прогоне 5 мин 04 с: `build` 32 с и `deploy` 4 мин 32 с; при самом первом запуске этап `Deployment status: publishing` длился около 9 минут).
:::

::::

:::{warning}
Три нюанса при первом запуске на GitVerse:
1. Подсказку пустого репозитория про `git branch -M master` нужно **игнорировать** – отправляйте ветку `main` в новый remote `verse`, а затем верните отслеживание на GitHub командой `git push -u origin main`.
2. Пункт **Настройки** в интерфейсе GitVerse спрятан справа за иконкой `⋮` (сразу после раздела «Аналитика»).
3. Перезапуск уже упавшего прогона CI/CD вызывает ошибку `multiple artifacts found for run ID`. Вместо перезапуска нужно запускать **новый** прогон вручную: **CI/CD → Deploy Jupyter Book to GitVerse Pages → Запустить**.
:::

::::{dropdown} Конфигурация `gitverse-gala` и отправка изменений на оба зеркала

Изолированная секция в `~/.ssh/config`:

:::{code} text
Host gitverse-gala
    HostName gitverse.ru
    User git
    IdentityFile ~/.ssh/id_ed25519_gala_verse
    IdentitiesOnly yes
:::

Первичное подключение второго remote и возврат отслеживания `main` на GitHub:

:::{code} bash
git remote add verse git@gitverse-gala:galka-art/my-art.git
git push -u verse main
git push -u origin main
:::

Обычный рабочий регламент публикации после каждого коммита:

:::{code} bash
git push
git push verse
:::

::::

(guide-showcase)=
## 5. Витрина, соавторство и регламент сборки

Когда комнаты наполнились первыми сериями работ, привели в порядок сам репозиторий: оформили корневой `README.md` с пятью бейджами статусов, строкой быстрых ссылок на оба сайта и баннером `assets/gallery-preview.png`.

::::{dropdown} Витрина `README.md`
:label: readme-preview
:class: text-sm
:open: true

:::{image} ../assets/site_logo.png
:alt: Логотип Арт-галереи
:width: 96px
:align: center
:::

:::{div}
:class: text-center

### Арт-галерея

Персональная онлайн-галерея картин: акварель и чёрно-белая графика на Jupyter Book 2 и MyST.

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-2ea44f?logo=github&logoColor=white)](https://galka-art.github.io/my-art/)
[![GitVerse Pages](https://img.shields.io/badge/GitVerse%20Pages-mirror-4b32c3?logo=git&logoColor=white)](https://galka-art.gitverse.site/my-art/)
[![Jupyter Book](https://img.shields.io/badge/Jupyter%20Book-2.x-F37626?logo=jupyter&logoColor=white)](https://jupyterbook.org/)
[![MyST](https://img.shields.io/badge/MyST-Markdown-1F75FE?logo=markdown&logoColor=white)](https://mystmd.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/galka-art/my-art/blob/main/LICENSE)

**[Главная](https://galka-art.github.io/my-art/)** ·
**[Зал акварели](https://galka-art.github.io/my-art/watercolor/)** ·
**[Зал графики](https://galka-art.github.io/my-art/graphics/)** ·
**[Новости галереи](https://galka-art.github.io/my-art/news/)** ·
**[Гайд](https://galka-art.github.io/my-art/site-guide/)**

:::

:::{image} ../assets/gallery-preview.png
:alt: Главная страница Арт-галереи
:align: center
:::

---

(readme-sections)=
## Разделы галереи

- **[Зал акварели](https://galka-art.github.io/my-art/watercolor/)** – морские этюды, пейзажи, архитектура, Санкт-Петербург, Венеция.
- **[Зал графики](https://galka-art.github.io/my-art/graphics/)** – чёрно-белый рисунок: архитектура, люди, Санкт-Петербург, пейзажи.
- **[Новости галереи](https://galka-art.github.io/my-art/news/)** – история пополнения коллекции, открытия новых залов и обновления сайта.
- **[Как устроен этот сайт](https://galka-art.github.io/my-art/site-guide/)** – пошаговые заметки о создании галереи на базе шаблона [SQL Lab в JupyterLab](https://magus1968.github.io/learning-sql/).

Сайт автоматически публикуется на две площадки:
- Основной адрес (GitHub Pages): `https://galka-art.github.io/my-art/`
- Зеркало (GitVerse Pages): `https://galka-art.gitverse.site/my-art/`

---

(readme-structure)=
### Структура проекта

:::{code} text
├── assets/                   # Логотип сайта и превью для README
├── gallery/                  # Страницы и изображения галереи
│   ├── index.md              # Главная страница (фойе)
│   ├── watercolor/           # Комнаты и работы акварелью
│   ├── graphics/             # Комнаты и работы графикой
│   ├── special/              # Особый фонд
│   └── site-guide.md         # Живой гайд по проекту
├── plugins/
│   └── myst-lightbox.mjs     # Плагин просмотра картин (GLightbox)
├── myst.yml                  # Конфигурация сайта и темы
├── toc.yml                   # Оглавление галереи
└── environment.yml           # Conda-окружение (art-book)
:::

---

(readme-local-run)=
### Локальный запуск

:::{code} bash
conda env create -f environment.yml -n art-book
conda activate art-book
jupyter book start
:::

---

(readme-license)=
### Лицензия

Код и оформление проекта распространяются по лицензии [MIT](https://github.com/galka-art/my-art/blob/main/LICENSE).

::::

(coauthor-note)=
Техническую основу проекта помогал настраивать супруг ([`magus1968`](https://github.com/magus1968)), но все коммиты отправляются от лица владельца галереи ([`galka-art`](https://github.com/galka-art)). Чтобы отображать вклад обоих в блоке `Contributors` без переключения SSH-ключей и смены автора коммита, в тело совместных коммитов добавляется строка `Co-authored-by:`.

::::{dropdown} Команды: коммит с `Co-authored-by:` и цикл локальной проверки

Добавление соавтора через второй параметр `-m`:

:::{code} bash
git commit \
  -m "docs(readme): add badges and banner" \
  -m "Co-authored-by: Alex Smile <196235120+magus1968@users.noreply.github.com>"
:::

Безопасный цикл локальной сборки и предпросмотра:

:::{code} bash
jupyter book clean
jupyter book build --all
jupyter book clean
jupyter book start
:::

::::

:::{warning}
**Обязательный регламент локальной сборки:** после полной проверки сайта командой `jupyter book build --all` перед запуском локального просмотра `jupyter book start` всегда выполняйте `jupyter book clean`. Иначе в кэше остаются артефакты статической сборки, и сервер просмотра падает с ошибкой `Cannot find asset for 'esm'`.
:::

(guide-backlog)=
## Ближайшие планы

- [x] Оформить карточку `About` в репозитории GitHub (`Description`, `Website`, `Topics`, видимость секций).
- [x] Проконтролировать появление [виджета `Contributors`](#coauthor-note) на GitHub.
- [x] Наполнить «Особый фонд» (`gallery/special.md`) с отображением миниатюр без увеличения.
- [ ] Написать текст и открыть [страницу «О художнике»](#about-draft) (`gallery/about.md`), раскомментировав её в `toc.yml`.
- [ ] При желании уточнить под картинами *«музейные»* подписи: материал, бумагу, размер и год создания.
- [ ] Определиться с верхним меню `site.nav` (с учётом плоских адресов `/sea`, `/architecture-1`, `/spb-1`, `/landscape-1`) и режимом боковой панели `toc`, а также продумать фрагменты `site.parts` (`banner`, `footer`, `primary_sidebar_footer`).
- [x] Настроить индексацию сайта в Google Search Console и Яндекс.Вебмастере.