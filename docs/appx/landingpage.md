---
title: Landing Page
label: landingpage
thumbnail: null
site:
  hide_outline: true
  hide_toc: true
  hide_title_block: true
---

+++ { "kind": "split-image" }
## Создайте свою стартовую страницу
отличный способ поприветствовать читателей и сразу задать понятную навигацию.

{button}`Открыть полную документацию <https://mystmd.org>`

![](../media/landing.png)

+++

Стартовая (посадочная) страница – это первое, что видит посетитель сайта. Поэтому важно, чтобы она сразу задавала нужное настроение и давала ключевые ориентиры. Как и в бумажной книге, оформление обложки может отличаться от остальных страниц.

В Jupyter Book для этого можно:
- оформить [стартовую страницу](https://jupyter-book.github.io/example-landing-pages/) с разделением экрана (`split-image`);
- настроить отдельные секции через [блоки контента](https://mystmd.org/guide/blocks#blocks);
- скрыть [боковое оглавление](https://mystmd.org/guide/website-navigation#hide-the-primary-sidebar);
- добавить [собственный подвал (footer)](https://mystmd.org/guide/website-navigation#style-your-footer);
- разместить [карточки](https://mystmd.org/guide/dropdowns-cards-and-tabs#cards) в сетке со ссылками на внутренние страницы или внешние ресурсы.

+++ {"kind": "justified"}
(hide-outline-and-table-of-contents)=
## Скрытие правого и левого оглавления
Чтобы задействовать всю ширину экрана, можно скрыть боковую навигацию, правое оглавление и верхний блок заголовка, добавив в YAML-шапку стартовой страницы (например, `intro.md` или `index.md`):

```markdown
---
site:
  hide_outline: true
  hide_toc: true
  hide_title_block: true
---
```

*(В оригинальном шаблоне TU Delft также используется плагин [page-last-updated](https://jupyter-book.github.io/myst-plugins/page-last-updated/) и параметр `no-update-date: true` для скрытия даты последнего обновления – в нашем проекте этот плагин не подключён.)*
+++

## Создание отдельных блоков
Вы можете выделять на странице отдельные секции с особым оформлением. Например, в самом верху использован макет `split-image`, а для [раздела про скрытие оглавлений](#hide-outline-and-table-of-contents) – макет `justified`.

Чтобы разместить блок *с разделением экрана* на стартовой странице, задаётся тип `split-image`. Он делит область на две части: с одной стороны – изображение, с другой – текст. Содержимое легко настроить под себя – например, добавить кнопку со ссылкой на нужную страницу или внешний сайт:

```markdown
+++ { "kind": "split-image" }
## Создайте свою стартовую страницу
отличный способ поприветствовать читателей и сразу задать понятную навигацию.

{button}`Открыть полную документацию <https://mystmd.org>`

![](../media/landing.png)

+++
```

Аналогично используется блок `justified`, который растягивает секцию на всю ширину экрана:

```markdown
+++ {"kind": "justified"}
```

## Карточки

На стартовых страницах часто размещают карточки со ссылками на разделы книги или внешние сайты – например, внутри широкого блока `justified`:

+++ {"kind": "justified"}

## С чего начать

::::{grid} 1 1 2 2
:::{card}
:header: 📖 Документация MyST
:link: https://mystmd.org/guide

Официальное руководство по сборке и публикации проектов в MyST и Jupyter Book 2.0, включая обзор необходимых инструментов.
:::

:::{card}
:header: ✍ Стартовый набор
:link: https://tud-jb-os.github.io/starterkit/

Стартовый шаблон от TU Delft, помогающий быстро развернуть собственный сайт на базе Jupyter Book.
:::

:::{card}
:header: 📈 Jupyter Book
:link: https://jupyterbook.org/

Основная документация Jupyter Book с описанием возможностей и примерами настройки.
:::

:::{card}
:header: 🌅 Галерея проектов
:link: https://jupyterbook.org/gallery/

Подборка интерактивных учебников и сайтов, опубликованных сообществом.
:::
::::

+++

+++ {"kind": "justified"}
## Галерея стартовых страниц
Ниже собраны примеры стартовых страниц, созданных сообществом Jupyter Book – их можно использовать как ориентир при оформлении собственной главной страницы.

::::{grid} 1 1 2 2
:::{card}
:header: mystmd
:link: https://mystmd.org/

Официальная документация движка MyST.
:::

:::{card}
:header: Jupyter Book
:link: https://jupyterbook.org/

Официальная документация Jupyter Book.
:::

:::{card}
:header: Личный сайт
:link: https://jupyter-book.github.io/workshop-template/landingpage/

Пример персонального сайта исследователя.
:::

:::{card}
:header: Учебная книга
:link: https://topocondmat.org/

Стартовая страница интерактивного онлайн-учебника.
:::
::::

+++
