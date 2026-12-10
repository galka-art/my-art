---
title: ReadMe
label: readme
thumbnail: null
subtitle: SQL Lab in JupyterLab
site:
  outline_maxdepth: 1
github: https://github.com/magus1968/learning-sql
subject: Technical Portfolio
venue: GitHub & GitVerse Pages
authors:
  - name: Alex Smirnov
    email: a9455440@gmail.com
    corresponding: true
    affiliations: Data & BI Analyst
date: 2026-12-06
abbreviations:
    MyST: Markedly Structured Text
    Jupyter Book: Build static Web-books
    JupySQL: Run & highlight SQL in Jupyter
---

:::{dropdown} Настройки
:label: readme-config
:class: text-sm
:open: true

- В блоке **README (Legacy)** с помощью директивы [`include`](xref:myst-guide#docs:include) автоматически подтягивается **текущий** устаревший [`README.md`](https://github.com/magus1968/learning-sql/blob/main/README.md) из корня репозитория.
%\
- В блоке **README (Draft)** размещён **черновик** новой версии (в разработке).
%\
- В YAML-шапку (`frontmatter`) добавлен параметр `outline_maxdepth: 1` (в секцию `site`), чтобы скрыть в правой панели лишние подзаголовки и оставить два главных – для удобного перехода между версиями README.
:::

::::{dropdown} README (Legacy)
:label: readme-legacy
:class: text-sm
:open: false

:::{include} ../../README.md
:::
::::


::::{dropdown} README (Draft)
:label: readme-draft
:class: text-sm
:open: false

# SQL Lab в JupyterLab

[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)](https://dev.mysql.com/)
[![Jupyter Book](https://img.shields.io/badge/Jupyter%20Book-2.0-F37626?logo=jupyter&logoColor=white)](https://jupyterbook.org/stable/)
[![Anaconda](https://img.shields.io/badge/Anaconda-Conda-44A833?logo=anaconda&logoColor=white)](https://www.anaconda.com/)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/magus1968/learning-sql/blob/main/LICENSE)  \
[![JupyterLab](https://img.shields.io/badge/Jupyter-Lab-F37626?logo=jupyter&logoColor=white)](https://jupyter.org/)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0-D71F00?logo=sqlalchemy&logoColor=white)](https://www.sqlalchemy.org/)
[![JupySQL](https://img.shields.io/badge/JupySQL-0.11-F37626?logo=jupyter&logoColor=white)](https://jupysql.readthedocs.io/)
[![PyMySQL](https://img.shields.io/badge/PyMySQL-1.2-4479A1)](https://pypi.org/project/PyMySQL/)
[![MyST](https://img.shields.io/badge/MyST-Markdown-1E88E5)](https://mystmd.org/)



Интерактивный учебный конспект по книге Алана Болье "Изучаем SQL" (3-е издание) в среде **JupyterLab**. Вместо статичного текста и сухой консоли все SQL-запросы выполняются прямо в блокнотах `.ipynb` к локальной базе MySQL 8.0 и публикуются в виде веб-книги на **Jupyter Book 2.0 (`mystmd`)**.

---

## Читать онлайн

Книга автоматически собирается и публикуется на двух площадках:
- **Основной сайт (GitHub Pages):** https://magus1968.github.io/learning-sql/
- **Зеркало (GitVerse Pages):** https://alexey-sm.gitverse.site/learning-sql/

---

## Что внутри

- **Живые запросы в блокнотах:** выполнение SQL через `%%sql` (`JupySQL` + `SQLAlchemy` + `PyMySQL`), вывод результатов в таблицы `Pandas` и перехват предупреждений сервера MySQL (`SHOW WARNINGS`) прямо в ячейку.
- **Учебный конспект и практика:** главы 2–11 по книге Болье с разборами, схемой и ER-диаграммой базы `Sakila`, сворачиваемыми решениями упражнений (часть глав в процессе наполнения) и разделом `SQL Style Guide` в предметном указателе.
- **Инженерные гайды по окружению:** настройка изолированного окружения Conda (`ds-book`), установка MySQL 8.0, связка JupyterLab + VS Code, замер времени выполнения (`jupyterlab_execute_time` и `%%time`), параллельный деплой на GitHub и GitVerse.
- **Читаемость и навигация:** увеличение диаграмм и скриншотов по клику (`myst-lightbox`), перекрёстные ссылки с hover-превью и автоподтягивание реальных конфигов проекта в документацию.

---

## Стек

- **СУБД и клиенты:** MySQL Server 8.0 (базы `sakila`, `ozerova`), DBeaver Community
- **Python и среда:** Python 3.12 (Anaconda, `conda-forge`, окружение `ds-book`), JupyterLab, VS Code, Git for Windows
- **Библиотеки и сборщик:** `SQLAlchemy`, `PyMySQL`, `JupySQL`, `Pandas`, `Jupyter Book 2.0 (mystmd)`

---

## Структура репозитория

- `docs/` – исходники книги (`intro/`, `adv/`, `chapters/`, `appx/`, `media/`)
- `plugins/` – локальные плагины MyST (`myst-lightbox.mjs`)
- `assets/`, `helpers/`, `manuals/`, `schemas/` – логотипы, вспомогательные скрипты, справочные материалы и схемы БД
- `.github/workflows/`, `.gitverse/workflows/` – сценарии CI/CD для GitHub Pages и GitVerse Pages
- `environment.yml`, `myst.yml`, `toc.yml` – окружение Conda, конфигурация и оглавление книги

---

## Локальный запуск

1. **Клонировать репозиторий:**
   ```bash
   git clone https://github.com/magus1968/learning-sql.git
   cd learning-sql
   ```

2. **Развернуть окружение Conda:**
   ```bash
   conda env create -f environment.yml
   conda activate ds-book
   ```

3. **Подготовить базу данных:**
   Установить MySQL Server 8.0 и загрузить учебную базу `sakila` по инструкции в разделе [Установка MySQL](https://magus1968.github.io/learning-sql/mysql-setup/).

4. **Запустить блокноты или предпросмотр сайта:**
   ```bash
   jupyter lab
   # или локальный сервер книги:
   jupyter book start
   ```

---

## Лицензия

Код и материалы репозитория распространяются по лицензии [MIT](https://github.com/magus1968/learning-sql/blob/main/LICENSE).
::::


