<div align="center">

<img src="assets/site_logo.png" alt="Логотип Арт-галереи" width="96" />

# Арт-галерея

Персональная онлайн-галерея картин: акварель и чёрно-белая графика на Jupyter Book 2 и MyST.

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-2ea44f?logo=github&logoColor=white)](https://galka-art.github.io/my-art/)
[![GitVerse Pages](https://img.shields.io/badge/GitVerse%20Pages-mirror-4b32c3?logo=git&logoColor=white)](https://galka-art.gitverse.site/my-art/)
[![Jupyter Book](https://img.shields.io/badge/Jupyter%20Book-2.x-F37626?logo=jupyter&logoColor=white)](https://jupyterbook.org/)
[![MyST](https://img.shields.io/badge/MyST-Markdown-1F75FE?logo=markdown&logoColor=white)](https://mystmd.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**[Главная](https://galka-art.github.io/my-art/)** ·
**[Зал акварели](https://galka-art.github.io/my-art/watercolor/)** ·
**[Зал графики](https://galka-art.github.io/my-art/graphics/)** ·
**[Новости галереи](https://galka-art.github.io/my-art/news/)** ·
**[Гайд](https://galka-art.github.io/my-art/site-guide/)**

<br />

<img src="assets/gallery-preview.png" alt="Главная страница Арт-галереи" width="840" />

</div>

---

## Разделы галереи

- **[Зал акварели](https://galka-art.github.io/my-art/watercolor/)** – морские этюды, пейзажи, архитектура, Санкт-Петербург, Венеция.
- **[Зал графики](https://galka-art.github.io/my-art/graphics/)** – чёрно-белый рисунок: архитектура, люди, Санкт-Петербург, пейзажи.
- **[Новости галереи](https://galka-art.github.io/my-art/news/)** – история пополнения коллекции, открытия новых залов и обновления сайта.
- **[Как устроен этот сайт](https://galka-art.github.io/my-art/site-guide/)** – пошаговые заметки о создании галереи на базе шаблона [SQL Lab в JupyterLab](https://magus1968.github.io/learning-sql/).

Сайт автоматически публикуется на две площадки:
- Основной адрес (GitHub Pages): `https://galka-art.github.io/my-art/`
- Зеркало (GitVerse Pages): `https://galka-art.gitverse.site/my-art/`

---

## Структура проекта

```text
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
```

---

## Локальный запуск

```bash
conda env create -f environment.yml -n art-book
conda activate art-book
jupyter book start
```

---

## Лицензия

Код и оформление проекта распространяются по лицензии [MIT](LICENSE).