---
title: Бенчмаркинг SQL-запросов
label: sql-benchmarking
thumbnail: null
subtitle: SQL Lab in JupyterLab
# license: CC-BY-4.0
github: https://github.com/magus1968/learning-sql
subject: Technical Portfolio
# subject: SQL Learning & Tooling
venue: GitHub & GitVerse Pages
abstract: |
  Как реализовать автоматический вывод времени выполнения SQL-запросов в JupyterLab, чтобы воспроизвести поведение консольного клиента MySQL CLI.
#  Реализация автоматического вывода времени выполнения SQL-запросов в интерфейсе Jupyter по аналогии с выводом консольного клиента MySQL CLI.
#  Интеграция плагина `jupyterlab_execute_time` для достижения функционального паритета (эмуляции поведения) интерактивной среды Jupyter с консольным клиентом MySQL CLI.
authors:
  - name: Alex Smirnov
    email: a9455440@gmail.com
    corresponding: true
    affiliations: Data & BI Analyst
date: 2026-08-20
abbreviations:
    MyST: Markedly Structured Text
    Jupyter Book: Инструмент сборки статических сайтов
    JupySQL: Расширение для запуска и подсветки SQL в Jupyter
    GitHub: Платформа хостинга репозиториев и совместной разработки
    GitHub Pages: Сервис бесплатного хостинга статических сайтов
    GitHub Actions: Платформа автоматизации рабочих процессов и CI/CD
    Pandas: Библиотека Python для анализа и обработки данных
    Polars: Мощный аналог Pandas на Rust/Python
---

(exec-time-intro)=
:::{dropdown} Бенчмаркинг в SQL
:open:
Это замер скорости выполнения запросов для оценки их эффективности. Мы фиксируем время работы каждой ячейки, чтобы наглядно сравнивать альтернативные варианты SQL-кода (например, работу `JOIN` против подзапроса).
:::

---

(exec-time-auto)=
## Автозамер: JupyterLab Execute Time

В текущей версии JupySQL класс [`SqlMagic`](https://github.com/ploomber/jupysql/blob/master/doc/api/configuration.md) не содержит встроенного флага для логирования времени выполнения самой СУБД. Однако в [документации](https://jupysql.readthedocs.io/en/latest/howto/benchmarking-time.html) предлагается решение через официальное расширение **`jupyterlab_execute_time`**, которое автоматически отображает время выполнения в *подвале*[^a] каждой ячейки:

[^a]: - **В архитектуре JupyterLab**:  \
    Область под кодовой ячейкой называется **подвал ячейки** или *футер ячейки* (в DOM-дереве это контейнер `.jp-Cell-footer` / `CellFooter`).
    - **В самом расширении `jupyterlab-execute-time`**:  \
    Разработчики называют этот элемент `execute time indicator` – **индикатор времени выполнения** (или *индикатор таймингов ячейки*).

:::{figure} media/jupysql-example-code-1240.png
:alt: Время запуска (2026-11-21 03:36:19) и длительность выполнения (81ms) в подвале ячейки JupyterLab
:width: 632px
:align: center

Единственный минус – индикатор `Last executed` не отображается **на сайте**.
:::

В [репозитории](https://github.com/deshaw/jupyterlab-execute-time) расширения указано, что плагин можно установить через `conda`. В [истории релизов](https://pypi.org/project/jupyterlab-execute-time/#history) актуальная версия – 3.3.0 от 23 дек. 2025 г.

Однако при проверке доступных версий в канале `conda-forge` оказывается, что последняя доступная там сборка – 3.2.0 от 13 сен. 2024 г.:

```bash
conda search -c conda-forge --override-channels jupyterlab_execute_time

# Name                   Version  Build         Channel
jupyterlab_execute_time  2.0.1    pyhd8ed1ab_0  conda-forge
...                      ...      ...           ...
jupyterlab_execute_time  3.2.0    pyhd8ed1ab_1  conda-forge
```

То есть разработчики опубликовали версию 3.3.0 на `PyPI`, но до сих пор не обновили рецепт в `conda-forge`, где все еще лежит билд 3.2.0.

Чтобы установить актуальную версию, придется использовать менеджер `pip`:

```bash
conda activate ds-book

pip install jupyterlab_execute_time
```

Так в итоговом файле зависимостей [environment.yml](#env-yml-file) появляется секция `pip`.

:::{dropdown} Весьма вероятно
:open:
что вам не потребуется постоянный вывод времени исполнения запроса. Тем более что можно точечно использовать встроенную магию `%%time`.

Однако **цель интеграции плагина в проект** – сделать вывод ячеек в JupyterLab таким же информативным, как в консольном клиенте MySQL CLI со страниц книги Алана Болье.
:::

---

(exec-time-manual)=
## Ручной замер: магия `%%time`

Поскольку JupySQL работает внутри Jupyter, мы можем комбинировать магические команды. Стандартная встроенная команда `%%time` замеряет время выполнения всей ячейки. Единственное условие: `%%time` всегда должна объявляться в ячейке **первой строкой**, перед `%%sql`.

:::{code} text
%%time
%%sql
SELECT c.email
FROM customer c
  INNER JOIN rental r
  ON c.customer_id = r.customer_id
WHERE date(r.rental_date) = '2005-06-14';
:::

:::{div}
:class: text-sm
<span style="color: #008000;">16 rows affected.</span>
:::

:::{code} text
CPU times: total: 0 ns
Wall time: 45 ms
:::

:::{glossary}
Wall time
: Астрономическое время – фактическое время от нажатия {kbd}`Shift` + {kbd}`Enter` до вывода результата в интерфейс.
:::

:::{important} Особенности `%%time` в связке с `%%sql`
:label: exec-time-caveats

В отличие от расширения `jupyterlab_execute_time`, у ручного замера есть два ограничения:
- **Подавление таблицы результата:** `%%time` перехватывает вывод ячейки (`execute_result`), поэтому в JupyterLab вместо таблицы отображаются только строка статуса (<span style="color: #008000;">16 rows affected.</span>) и время выполнения.
%  \
- **Совмещение таблицы и времени на сайте:** чтобы вывести на страницу и саму таблицу, и время под ней (при этом [скрыв служебный код замера](#remove-input-time) тегом `remove-input`), приходится использовать пару ячеек (`%%sql` и `%%time` + `%%sql`) и прогонять блокнот в два этапа:
    - сначала с `%config SqlMagic.feedback = False` для вывода чистых таблиц,
    - затем с `True` для строк статуса и времени выполнения.

Наглядно этот приём показан в [Главе 2](#ch02-config).
:::

---

(exec-time-summary)=
## Особенности и выводы

:::{card}
:header: **1. Автозамер по умолчанию**

Несмотря на возможность использования встроенной магии `%%time`, в проекте задействован плагин `jupyterlab_execute_time` – чтобы фиксация времени выполнения запроса происходила **автоматически**.
:::

:::{card}
:header: **2. Ограничение плагина на сайте**
:footer: Этот момент аналогичен отсутствию на собранном сайте [подсветки синтаксиса](#using-cell-tags) MySQL в ячейках `%%sql`.

Единственный нюанс плагина `jupyterlab_execute_time` – время отображается в интерфейсе Jupyter, но не переносится в статическую верстку сайта Jupyter Book.
:::

:::{card}
:header: **3. Компромисс ручного замера `%%time`**

Магия `%%time` отображает время и в блокнотах Jupyter, и на сайте; но в отличие от `jupyterlab_execute_time` скрывает вывод таблицы результата под ячейкой (оставляя только строку статуса `feedback`).
:::

:::{card}
:header: **4. Что именно входит в замер**
:footer: Для локальной учебной базы (Sakila) эти накладные расходы минимальны, однако чистое время исполнения на сервере (показываемое в MySQL CLI) всегда будет немного меньше общего времени выполнения ячейки.

{term}`Wall time`, которое фиксируют `%%time` и `jupyterlab_execute_time` – это **полное время жизненного цикла ячейки**:
   - формирование и отправка запроса через Python и драйвер `PyMySQL` в базу данных;
   - исполнение запроса на стороне сервера MySQL;
   - передача результирующей выборки обратно в Python и ее преобразование в табличный вид.
:::

---
