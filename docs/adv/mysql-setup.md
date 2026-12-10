---
title: Установка MySQL
label: mysql-setup
thumbnail: null
subtitle: SQL Lab in JupyterLab
# license: CC-BY-4.0
github: https://github.com/magus1968/learning-sql
subject: Technical Portfolio
# subject: SQL Learning & Tooling
venue: GitHub & GitVerse Pages
abstract: |
  В главе 2 Алан Болье отмечает, что тема установки сервера MySQL на компьютере читателя [выходит за рамки книги](#mysql-self-install) и при необходимости установку нужно будет выполнить самостоятельно.
  
  Данный раздел **закрывает вопрос установки** на компьютер пользователя **сервера базы данных MySQL** и базы данных **Sakila**.
authors:
  - name: Alex Smirnov
    email: a9455440@gmail.com
    corresponding: true
    affiliations: Data & BI Analyst
date: 2026-10-09
abbreviations:
    MyST: Markedly Structured Text
    ПКМ: Правая Кнопка Мыши
    Jupyter Book: Build static Web-books
    JupySQL: Run & highlight SQL in Jupyter
    Pandas: Библиотека Python для анализа и обработки данных
    Polars: Мощный аналог Pandas на Rust/Python
---

Перед **первой** установкой MySQL рекомендую к просмотру три видео:
- [Установка MySQL](https://stepik.org/lesson/206803/step/2?unit=563745) от Shultais Education, Stepik;
- [Установка MySQL сервера](https://stepik.org/lesson/1413879/step/1?unit=1431702) от Pragmatic Programmer, Stepik;
- [How to install MySQL...](https://www.youtube.com/watch?v=fzd6-qcLzrE) от Amit Thinks, YouTube (выбрать в настройках звуковую дорожку с Русским языком).

Изучив первые два видеогайда (например, чтобы увидеть что делать в случае отсутствия в Windows необходимых для установки компонентов[^1]), за основу возьмем третий гайд, потому что автор рассматривает *кастомную* установку.

[^1]: В большинстве случаев в системе может отсутствовать пакет [Microsoft Visual C++ 2015–2022 Redistributable (x64)](https://learn.microsoft.com/ru-ru/cpp/windows/latest-supported-vc-redist?view=msvc-170).
    
    Если инсталлятор на старте выдаст ошибку о нехватке библиотек Visual C++, сначала установите пакет Visual C++ Redistributable (x64) и перезапустите установщик.

Но сделаем точечную корректировку на этапе выбора устанавливаемых компонентов, поскольку нам нужна база данных Sakila.

---

(mysql-download)=
## Скачивание инсталлятора

Для Windows воспользуемся инсталлятором [MySQL Installer](https://dev.mysql.com/downloads/installer/), на момент написания версией 8.0.46 (565.9M), чтобы за один раз установить совместимые версии:
- MySQL Server 8.0 version 8.0.46
- MySQL Shell 8.0 version 8.0.46
- MySQL Workbench 8.0 CE version 8.0.47
- Sample Databases 8.0 version 8.0.46, с базой данных Sakila

::::{note} MySQL Installer [^2]
:class: simple dropdown
:open: true
:icon: false
[^2]: Этот блок оставлен развернутым, чтобы показать как выглядит скриншот *под капотом*.

    - Кликнув по заголовку, блок можно закрыть (свернуть).

    - Чтобы увидеть изображение в оригинальном размере: \
    *ПКМ по скрину &rarr; Открыть картинку в новой вкладке.*

:::{figure} media/mysql-install-00-mysql-installer.png
:alt: MySQL Installer
:align: center
На момент скачивания версия может быть выше, поэтому выберите последнюю версию 8.0.хх из списка и адаптируйте установку к скачанной версии. Либо скачайте используемую в проекте версию 8.0.46 из [архива](https://downloads.mysql.com/archives/installer/)[^3].

[^3]: Если на момент скачивания версия 8.0.46 уже не будет последней актуальной.
:::
::::

Из видеогайдов уже знаем, что после нажатия **Download** будет предложено зарегистрироваться: мы предложение проигнорируем, выбрав ссылку **No thanks, just start my download**. После этого начнется загрузка файла mysql-installer-community-8.0.46.0.msi.

---

(mysql-install)=
## Установка

Запускаем скачанный инсталлятор. Поскольку по видеогайдам с процессом установки уже знакомы, чтобы проще контролировать процесс установки, далее будут зафиксированы только **чек-боксы необходимых параметров**, а **скриншоты** скрыты в раскрывающихся блоках.

::::{note} Choosing a Setup Type [^4]
:class: simple dropdown
:open: false
:icon: false
[^4]: Это раскрывающийся блок, кликнув по которому отобразится скриншот.

    Как написал выше – все скриншоты убраны в такие раскрывающиеся блоки чтобы **не загромождать** текст, но **была возможность** отобразить и подсмотреть.

:::{figure} media/mysql-install-01-choosing-a-setup-type.png
:alt: Choosing a Setup Type
:align: center
ПКМ по скрину &rarr; Открыть картинку в новой вкладке
:::
::::

Выбираем тип установки Custom.

- [ ] Server only
- [ ] Client only
- [ ] Full
- [x] **Custom**

---

(mysql-select-products)=
::::{note} Select Products
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-02-select-products.png
:align: center
:::

:::{figure} media/mysql-install-03-select-products.png
:align: center
:::
::::

Выбираем сервер баз данных, графическую среду (IDE) и консоль (CLI) – для работы с базами данных. А также **Samples and Examples** – для установки необходимой нам базы данных **Sakila**.

% **MySQL Servers**
- [x] **MySQL Server** → MySQL Server 8.0.46 - X64 \
  *(сервер баз данных)*
% 
% **Applications**
- [x] **MySQL Workbench** → MySQL Workbench 8.0.47 - X64 \
  *(IDE для открытия оригинального файла [sakila.mwb](https://dev.mysql.com/doc/sakila/en/sakila-installation.html) – для изучения структуры данных (схемы связей) исследуемой базы данных)*
- [x] **MySQL Shell** → MySQL Shell 8.0.46 - X64 \
  *(консольная утилита)*
- [ ] **MySQL Router** *(НЕ нужен): это инструмент для распределения нагрузки между несколькими серверами. При обучении на одном компьютере он бесполезен и будет зря тратить ресурсы.*
% 
% **Documentation**
- [ ] **MySQL Documentation** → MySQL Documentation 8.0.46 X86 \
  *(установить можно, но на практике 99% разработчиков используют официальный сайт [mysql.com](https://dev.mysql.com/doc/)).*
- [x] **Samples and Examples** → Samples and Examples 8.0.46 - X86 \
  *(учебные базы `sakila` и `world`)*

:::{div}
:class: text-base

- [ ] Enable the Select Features page to customize product features – оставить пустым.
:::

---

::::{note} Installation
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-04-installation.png
:align: center
:::

:::{figure} media/mysql-install-05-installation.png
:align: center
:::
::::

Проверяем список выбранных для установки на предыдущем шаге компонентов, запускаем установку {kbd}`Execute` → {kbd}`Next`.

---

::::{note} Product Configuration
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-06-product-configuration.png
:align: center
:::
::::

Сервер и демонстрационные базы данных готовы к настройке → {kbd}`Next`.

---

(mysql-port-3306)=
::::{note} Type and Networking
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-07-type-and-networking.png
:align: center
:::
::::

Оставляем *дефолтные* параметры без изменений → {kbd}`Next`.

- [x] Config Type: **Development Computer**
- [x] TCP/IP
- [x] Port: **3306** [^5]
- [x] X Protocol Port: **33060**
- [x] Open Windows Firewall ports for network access
- [ ] Named Pipe
- [ ] Shared Memory
- [ ] Show Advanced and Logging Options

[^5]: По умолчанию у mysql порт **3306**

Единственное на что следует обратить внимание – значение параметра **Port**, которое будет использоваться при подключении к серверу для работы с базой данных через внешние SQL-клиенты (DBeaver, Workbench или DataGrip) и среды разработки (**JupyterLab**[^6], VS Code или PyCharm).

[^6]: Проект в принципе *заточен* под **JupyterLab** (90%), но также используются DBeaver (7%) и Workbench (3%).

---

::::{note} Authentication Method
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-08-authentication-method.png
:align: center
:::
::::

Нам не требуется совместимость с версией 5.х, оставляем *дефолтный* выбор.

- [X] Use Strong Password Encryption for Authentication (RECOMMENDED)
- [ ] Use Legacy Authentication Method (Retain MySQL 5.x Compatibility)

---

::::{attention} Account and Roles
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-09-accounts-and-roles.png
:align: center
:::
::::

Введенный пароль нужно <span style="color: #ea580c;">запомнить</span>. Но если устанавливаете на личном компьютере – смысла изобретать сложный пароль нет никакого.

- [x] MySQL Root Password
- [x] Repeat Password

Дополнительные пользователи нам не нужны, будем пользоваться доступом через пользователя **root** → {kbd}`Next`.

---

(mysql-windows-service)=
::::{note} Windows Service
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-10-windows-service.png
:align: center
:::
::::

Параметры настройки запуска MySQL в качестве системной службы не меняем.

- [x] Configure MySQL Server as Windows Service
- [x] Windows Service Name: **MySQL80**
- [x] Start the MySQL Server at System Startup \
  *(автоматический запуск базы данных при старте Windows.)*
- [x] Standard System Account
- [ ] Custom User

Поскольку параметр автоматического запуска базы данных при старте системы оставили отмеченным, будет полезным знать, как автозапуск при необходимости отключить, если вдруг поняли что не собираетесь работать с базой данных каждый день – чтобы сервер не висел в памяти компьютера вхолостую и не тратил ресурсы.

:::{card}
:header: **Как отключить автоматический запуск сервера**

1. Нажать комбинацию клавиш {kbd}`Win` + {kbd}`R`, ввести команду `services.msc` и нажать {kbd}`Enter` – откроется окно управления службами Windows.
2. Найти в списке службу **MySQL80** и дважды кликнуть по ней.
3. В открывшемся окне на вкладке **Общие** изменить значение параметра **Тип запуска** (Startup type) с *Автоматически* на **Вручную** (Manual) и нажать ОК.
:::

Теперь сервер больше не будет загружать систему при старте компьютера, но его всегда можно запустить вручную.

:::{card}
:header: **Как запустить службу вручную через Диспетчер задач**

1. Нажать {kbd}`Ctrl` + {kbd}`Shift` + {kbd}`Esc`, чтобы открыть **Диспетчер задач**.
2. Перейти на вкладку **Службы** (Services).
3. Найти в списке службу **MySQL80**.
4. Кликнуть по ней правой кнопкой мыши и выбрать **Запустить** (Start).
:::

---

(mysql-data-dir)=
::::{note} Server File Permissions
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-11-server-file-permissions.png
:alt: Server File Permissions
:align: center
Место сохранения баз данных: **C:\ProgramData\MySQL\MySQL Server 8.0\Data**
:::
::::

Права доступа к служебным файлам и базам данных MySQL на уровне операционной системы оставляем по умолчанию → {kbd}`Next`.

- [x] Yes, grant full access to the user running the Windows Service (if applicable) and the administrators group only. Other users and groups will not have access.
- [ ] Yes, but let me review and configure the level of access.
- [ ] No, I will manage the permissions after the server configuration.

---

::::{note} Apply Configuration
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-12-apply-configuration.png
:align: center
:::

:::{figure} media/mysql-install-13-apply-configuration.png
:align: center
:::
::::

Запускаем процесс применения и сохранения всех выбранных настроек {kbd}`Execute` → {kbd}`Finish`.

---

::::{note} Product Configuration
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-14-product-configuration.png
:align: center
:::
::::

После применения основных настроек инсталлятор вернется к **Product Configuration** чтобы приступить к настройке компонента **Samples and Examples** → {kbd}`Next`.

---

::::{note} Connect To Server
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-15-connect-to-server.png
:align: center
:::

:::{figure} media/mysql-install-16-connect-to-server.png
:align: center
:::
::::

- [x] User name: **root**
- [x] Password: **ввести**

Вводим созданный пароль –> проверяем связь[^7] кнопкой {kbd}`Check` → {kbd}`Next`.

[^7]: Окно **Connect To Server** – это важный технический шаг.
    
    Установщик MySQL не может просто так взять и скопировать демонстрационную базу данных `sakila` на компьютер. Ему нужно зайти внутрь только что созданного SQL-сервера, создать там пустую схему и выполнить SQL-скрипты.
    
    Для этого инсталлятору требуются права администратора базы данных (пользователя root). Кнопка **Check** имитирует реальное подключение к серверу. Если пароль введен верно, статус меняется на *Connection succeeded*, и установщик получает *зеленый свет* на создание таблиц.

---

::::{note} Apply Configuration
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-17-apply-configuration.png
:align: center
:::

:::{figure} media/mysql-install-18-apply-configuration.png
:align: center
:::
::::

Запускаем процесс развертывания демонстрационных баз данных → {kbd}`Execute` → {kbd}`Finish`.

---

::::{note} Product Configuration
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-19-product-configuration.png
:align: center
:::
::::

После успешного развертывания баз данных инсталлятор покажет финальный статус конфигурации компонентов → {kbd}`Next`.

---

::::{note} Installation Complete
:class: simple dropdown
:open: false
:icon: false

:::{figure} media/mysql-install-20-installation-complete.png
:align: center
:::
::::

В последнем окне снимаем отметки автоматического запуска программ, запустим нужное по необходимости → {kbd}`Finish`.

- [ ] Start MySQL Workbench after setup
- [ ] Start MySQL Shell after setup

---

(mysql-verify)=
## Проверка установки

Чтобы убедиться, что сервер MySQL работает корректно, и проверить доступ к базе данных **Sakila**, достаточно подключиться к СУБД через стандартный консольный клиент.

(mysql-client-launch)=
### Запуск клиента

Запустим утилиту `mysql` через стандартный консольный клиент в меню Windows: \
Пуск → MySQL → MySQL Server 8.0 → **MySQL 8.0 Command Line Client - Unicode**[^8]

[^8]: Почему именно **Unicode**?
    - **MySQL 8.0 Command Line Client** – запускает консоль в стандартной для русской Windows кодировке **CP1251** (или OEM 866).
    - **MySQL 8.0 Command Line Client - Unicode** – принудительно запускает консоль с поддержкой **UTF-8** (Юникод) и системными шрифтами, которые умеют этот Юникод отображать.
    
    В базе данных **Sakila** все данные (имена актеров, названия фильмов) написаны на английском языке и отобразятся в любой консоли.
    
    Однако если написать SQL-запрос с комментариями на русском языке или вставить в таблицу данные на кириллице, то в обычной консоли получим *кракозябры*. В Unicode-версии кириллица отобразится корректно.

В открывшемся окне терминала появится запрос пароля суперпользователя:

:::{code} cmd
:label: mysql-code-client-password
:filename: MySQL 8.0 Command Line Client - Unicode

Enter password: ********
:::

Вводим пароль пользователя **root**, заданный при установке, и жмем {kbd}`Enter`. \
При успешном входе отобразится приветствие сервера и приглашение командной строки `mysql>`:

:::{code} cmd
:label: mysql-code-client-welcome
:filename: MySQL 8.0 Command Line Client - Unicode

Enter password: ********
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 11
Server version: 8.0.46 MySQL Community Server - GPL

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> 
:::

(mysql-check-sakila)=
### Проверка подключения

Для просмотра доступных баз данных выполним команду `SHOW DATABASES;`:

:::{code} cmd
:label: mysql-code-show-databases
:filename: MySQL 8.0 Command Line Client - Unicode

mysql> show databases;
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| sakila             |  <--
| sys                |
| world              |
+--------------------+
8 rows in set (0.00 sec)

mysql>
:::

В выводе должна присутствовать база данных **Sakila**. \
Переключимся на нее `USE sakila;` и выведем список таблиц через `SHOW TABLES;`:

:::{code} cmd
:label: mysql-code-show-tables
:filename: MySQL 8.0 Command Line Client - Unicode

mysql> use sakila;
Database changed
mysql> show tables;
+----------------------------+
| Tables_in_sakila           |
+----------------------------+
| actor                      |
| actor_info                 |
| address                    |
| category                   |
| city                       |
| country                    |
| customer                   |
| customer_list              |
| film                       |
| film_actor                 |
| film_category              |
| film_list                  |
| film_text                  |
| inventory                  |
| language                   |
| nicer_but_slower_film_list |
| payment                    |
| rental                     |
| sales_by_film_category     |
| sales_by_store             |
| staff                      |
| staff_list                 |
| store                      |
+----------------------------+
23 rows in set (0.00 sec)

mysql> quit
:::

Список таблиц подтверждает, что база данных **Sakila** доступна для работы.

Для завершения сеанса и закрытия консоли вводим `exit` (или `quit`) &rarr; {kbd}`Enter`.

(mysql-path)=
### Добавление в PATH

Работать с базой данных через консольный клиент `mysql` можно не только через стандартные ярлыки **MySQL 8.0 Command Line Client**. Чтобы вызывать утилиту `mysql` напрямую из **любого** терминала в системе[^9] (CMD, PowerShell, Git Bash), достаточно добавить путь к исполняемым файлам СУБД в системную переменную Path.

[^9]: В базовых руководствах эту настройку часто опускают, хотя она занимает пару минут и существенно упрощает повседневную работу: позволяет проверить статус базы или быстро накатить дамп прямо из консоли текущего проекта, не открывая внешние SQL-клиенты.

Шаги настройки соответствуют фрагменту видеогайда [How to install MySQL...](https://www.youtube.com/watch?v=fzd6-qcLzrE) с отметки `4:44`:

1. Скопировать путь к папке с исполняемыми файлами сервера: \
    `C:\Program Files\MySQL\MySQL Server 8.0\bin`
2. Открыть меню Пуск и начать вводить: *изменение системных переменных*.
3. В результатах поиска выбрать **Изменение системных переменных среды**.
4. В открывшемся окне **Свойства системы** на вкладке **Дополнительно** нажать кнопку **Переменные среды...**
5. В окне **Переменные среды** в нижней секции **Системные переменные** найти в списке строку с переменной **Path** → выделить ее и нажать **Изменить...**
6. В окне **Изменить переменную среды** нажать кнопку **Создать** и вставить скопированный путь `C:\Program Files\MySQL\MySQL Server 8.0\bin`
7. Нажать **ОК** во всех трех открытых окнах, чтобы применить и сохранить изменения.

:::{important}
Если до изменения переменной Path окна терминалов уже были открыты, их необходимо **закрыть и запустить заново**, чтобы операционная система применила обновленные переменные окружения.
:::

% После этого путь пропишется в системе, и консольную утилиту `mysql` можно будет вызывать в любом терминале независимо от текущего рабочего каталога командой `mysql -u root -p`.

:::{glossary}
mysql -u root -p
: После этого путь пропишется в системе, и консольную утилиту `mysql` можно будет вызывать в любом терминале независимо от текущего рабочего каталога командой `mysql -u root -p`.
:::

Например, так выглядит вызов `mysql` с вводом пароля суперпользователя и просмотром базы **Sakila** в командной строке Windows (**CMD**):

:::{code} cmd
:label: mysql-code-cmd-usage
:filename: Command Prompt

Microsoft Windows [Version 10.0.19044.7725]
(c) Корпорация Майкрософт (Microsoft Corporation). Все права защищены.

C:\Users\YOUR_USERNAME>mysql -u root -p
Enter password: ********
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 9
Server version: 8.0.46 MySQL Community Server - GPL

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> show databases;
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| sakila             |
| sys                |
| world              |
+--------------------+
6 rows in set (0.06 sec)

mysql> use sakila;
Database changed
mysql> show full tables;
+----------------------------+------------+
| Tables_in_sakila           | Table_type |
+----------------------------+------------+
| actor                      | BASE TABLE |
| actor_info                 | VIEW       |
| address                    | BASE TABLE |
| category                   | BASE TABLE |
| city                       | BASE TABLE |
| country                    | BASE TABLE |
| customer                   | BASE TABLE |
| customer_list              | VIEW       |
| film                       | BASE TABLE |
| film_actor                 | BASE TABLE |
| film_category              | BASE TABLE |
| film_list                  | VIEW       |
| film_text                  | BASE TABLE |
| inventory                  | BASE TABLE |
| language                   | BASE TABLE |
| nicer_but_slower_film_list | VIEW       |
| payment                    | BASE TABLE |
| rental                     | BASE TABLE |
| sales_by_film_category     | VIEW       |
| sales_by_store             | VIEW       |
| staff                      | BASE TABLE |
| staff_list                 | VIEW       |
| store                      | BASE TABLE |
+----------------------------+------------+
23 rows in set (0.01 sec)

mysql> quit
Bye
:::

А так в **Git Bash** выглядит вызов `mysql` cразу c вводом пароля суперпользователя и указанием целевой базы Sakila в одной строке:

:::{code} cmd
:label: mysql-code-git-bash-usage
:filename: Git Bash

YOUR_USERNAME@COMPUTER MINGW64 ~
$ mysql -u root -p sakila
Enter password: ********
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 8
Server version: 8.0.46 MySQL Community Server - GPL

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> select database();
+------------+
| database() |
+------------+
| sakila     |
+------------+
1 row in set (0.00 sec)

mysql> status
--------------
mysql  Ver 8.0.46 for Win64 on x86_64 (MySQL Community Server - GPL)

Connection id:          13
Current database:       sakila
Current user:           root@localhost
SSL:                    Cipher in use is TLS_AES_256_GCM_SHA384
Using delimiter:        ;
Server version:         8.0.46 MySQL Community Server - GPL
Protocol version:       10
Connection:             localhost via TCP/IP
Server characterset:    utf8mb4
Db     characterset:    utf8mb4
Client characterset:    cp866
Conn.  characterset:    cp866
TCP port:               3306
Binary data as:         Hexadecimal
Uptime:                 12 hours 55 min 30 sec

Threads: 2  Questions: 29  Slow queries: 0  Opens: 164  Flush tables: 3  Open tables: 83  Queries per second avg: 0.000
--------------

mysql> CHECK TABLE film;
+-------------+-------+----------+----------+
| Table       | Op    | Msg_type | Msg_text |
+-------------+-------+----------+----------+
| sakila.film | check | status   | OK       |
+-------------+-------+----------+----------+
1 row in set (0.03 sec)

mysql> quit
Bye
:::

(mysql-cli-tools)=
**Почему добавление в PATH так ценно**.

В папке `C:\Program Files\MySQL\MySQL Server 8.0\bin` лежит не только утилита `mysql`. Добавив этот путь в Path, мы получаем прямой доступ ко всему набору консольных инструментов:

| Утилита    | Для чего используется                   | Пример команды в терминале                                                              |
| ---------- | --------------------------------------- | --------------------------------------------------------------------------------------- |
| mysql      | Работа с SQL-запросами                  | mysql -u root -p                                                                        |
| mysqladmin | Быстрая проверка здоровья сервера       | mysqladmin -u root -p status<br>mysqladmin -u root -p ping (*ответит:* mysqld is alive) |
| mysqlcheck | Проверка базы на ошибки без входа в SQL | mysqlcheck -u root -p sakila                                                            |
| mysqldump  | Создание резервной копии (дампа)        | mysqldump -u root -p sakila > backup.sql                                                |

Именно поэтому настройка Path – это не просто *косметика*, а открытие доступа ко всем инструментам администрирования прямо из рабочего терминала.

---

(mysql-extra)=
## Что еще

::::{seealso} Тезисно.
:class: simple dropdown
:open: false
:icon: true

:::{div}
:class: text-sm
1. Запуск **MySQL Workbench** и открытие модели данных [sakila.mwb](https://dev.mysql.com/doc/sakila/en/sakila-installation.html) для изучения структуры данных (схемы связей) исследуемой базы данных.
    - Запустить MySQL Workbench и создать новое подключение к локальному серверу.
    - В верхнем меню выбрать **File** –> **Open Model** и указать путь к скачанному файлу `sakila.mwb`.
    - Дважды кликнуть по иконке схемы в блоке **EER Diagrams**[^10] чтобы открыть интерактивную визуальную карту таблиц.
    - Изучить связи (внешние ключи) между ключевыми сущностями: `actor`, `film`, `customer` и `rental`.

[^10]: **Enhanced Entity-Relationship Diagram** – расширенная диаграмма *сущность-связь*.

    MySQL Workbench устанавливаем только для одной конкретной задачи – открыть файл `sakila.mwb` и наглядно увидеть схему связей (EER-диаграмму) учебной базы данных.

---

2. [Скачивание](https://dev.mysql.com/doc/index-other.html) и [установка](https://dev.mysql.com/doc/sakila/en/sakila-installation.html) базы данных Sakila в случае, если сервер MySQL был установлен ранее без демонстрационной базы данных[^11].

[^11]: Правда нужно понять насколько подробно расписывать, т.к. Алан Болье повествует об этом [в начале](#sakila-load-steps) Главы 2.

```cmd
mysql -u root -p < sakila-schema.sql
mysql -u root -p < sakila-data.sql
```
:::
::::

---
