/* ==========================================================================
   05 · Каталог игр — сценарий страницы
   Живой поиск, фильтр по жанру, сортировка и модальное окно.

   Карта разделов:
     1. Данные каталога (GAMES)          — единственный источник правды
     2. Жанры (GENRES)                   — список пилюль и ключи фильтра
     3. Состояние интерфейса (state)     — что сейчас выбрано
     4. Утилиты                          — короткие помощники
     5. Подготовка данных                — номера, индекс, строка поиска
     6. Элементы страницы                — ссылки на узлы DOM
     7. Жанры: счётчики и разметка       — .filter() по данным
     8. Фильтр, сортировка, сетка        — .filter() / .sort() / .map() и страницы
     9. Модальное окно                   — открытие, закрытие, листание
    10. События                          — делегирование и клавиатура
    11. Старт                            — первый рендер

   Идея урока: HTML почти пустой, все карточки печатает JS из массива GAMES.
   Поэтому «добавить игру» = добавить объект в массив, а не править вёрстку.
   ========================================================================== */

/* ---------- 1. Данные каталога ---------- */
/* Поля объекта:
     slug        — имя файла картинки в ./assets/img/games/ (без расширения)
     title / sub — русское и английское названия
     genre       — подпись бейджа, genreKey — ключ фильтра и цвета бейджа
     players     — число игроков, time — время партии в минутах, age — возраст
     complexity  — сложность от 1 до 4 (столько точек закрашено)
     author / publisher — подвал карточки и модального окна
     tagline     — короткий слоган, about[] — абзацы описания
     mechanics[] — теги механик, why — блок «Почему стоит»
     kind        — необязательная плашка «Дополнение» / «Подарочное издание» */

const GAMES = [
  {
    slug: 'ticket-to-ride',
    title: 'Билет на поезд: Европа',
    sub: 'Ticket to Ride: Europe',
    genre: 'Семейные',
    genreKey: 'family',
    players: '2–5',
    time: '30–60',
    age: '8+',
    complexity: 2,
    author: 'Алан Р. Мун',
    publisher: 'Days of Wonder',
    tagline: 'Собирайте маршруты по карте Европы: туннели, паромы и последний вагон, который всё решает.',
    about: [
      'Классика Алана Муна, с которой начинали миллионы. Вы тянете карты вагонов, забираете маршруты и соединяете города — а соперники точно так же перекрывают вам путь.',
      'Правила объясняются за пять минут, но партия всё равно держит в напряжении: кому-то не хватит одного вагона, а кто-то соберёт самый длинный путь и заберёт бонус.'
    ],
    mechanics: ['Сбор сетов', 'Прокладка маршрутов', 'Планирование'],
    why: 'Лучшая первая «взрослая» настолка: простая на входе, но с настоящими решениями за столом.'
  },
  {
    slug: 'king-of-tokyo',
    title: 'Повелитель Токио: Монстр Бокс',
    sub: 'King of Tokyo: Monster Box',
    genre: 'Семейные',
    genreKey: 'family',
    players: '2–6',
    time: '30',
    age: '8+',
    complexity: 1,
    author: 'Ричард Гарфилд',
    publisher: 'IELLO · GaGa Games',
    tagline: 'Гигантские монстры дерутся за Токио: кубики, когти и немного здравого смысла.',
    about: [
      'Ричард Гарфилд придумал вечериночный файтинг: вы — кайдзю, который рвётся в центр Токио. Кубики дают когти, энергию и лечение, а оставаться в городе выгодно ровно до тех пор, пока все не начнут бить именно вас.',
      '«Монстр Бокс» — большая коробка с дополнительными монстрами и эволюциями: можно играть и базовым набором, и сразу всем зоопарком.'
    ],
    mechanics: ['Кубики', 'Выбивание', 'Король горы'],
    why: 'Правила на полстраницы, крики за столом и двадцать минут чистого азарта.'
  },
  {
    slug: 'tsvetarium',
    title: 'Цветариум',
    sub: '',
    genre: 'Детям',
    genreKey: 'kids',
    players: '2–5',
    time: '20–30',
    age: '7+',
    complexity: 1,
    author: '',
    publisher: 'Банда умников',
    tagline: 'Таблица умножения превращается в цветочный рынок: покупайте, продавайте, запоминайте.',
    about: [
      'Игроки — продавцы цветов: чтобы выполнить заказ, нужно пересчитать стоимость букета. Умножение здесь не учат по табличке, а тренируют в игре.',
      'Три уровня сложности позволяют играть с первоклассником и с пятиклассником в одну коробку: правила меняются, а азарт остаётся.'
    ],
    mechanics: ['Счёт', 'Арифметика', 'Обучение'],
    why: 'Дети считают азартно, без слёз и зубрёжки — а родители видят, где именно спотыкается ребёнок.'
  },
  {
    slug: 'battle-line',
    title: 'Battle Line',
    sub: 'Schotten Totten',
    genre: 'Дуэли',
    genreKey: 'duel',
    players: '2',
    time: '30',
    age: '10+',
    complexity: 2,
    author: 'Райнер Книциа',
    publisher: 'GMT Games',
    tagline: 'Дуэль Книции: девять флагов, шесть карт в руке и ни одного лишнего хода.',
    about: [
      'Двое выкладывают карты в линии у девяти флагов. Три карты подряд, пара, флеш — простая покерная логика и жёсткая борьба за темп.',
      'Тактические карты меняют правила на ходу, а победа достаётся тому, кто первым возьмёт пять флагов или три соседних.'
    ],
    mechanics: ['Комбинации', 'Блеф', 'Контроль флагов'],
    why: 'Короткая, злая и невероятно глубокая дуэль: одна из лучших игр Книции за двадцать минут.'
  },
  {
    slug: 'rokugan',
    title: 'Битва за Рокуган',
    sub: 'Battle for Rokugan',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–4',
    time: '45–60',
    age: '14+',
    complexity: 3,
    author: '',
    publisher: 'Fantasy Flight Games',
    tagline: 'Тайные приказы, провинции и честь: соберите Большую Империю из земель Рокугана.',
    about: [
      'Игроки тайно размещают приказы на карте провинций: атака, защита, разведка. Никто не знает, что задумал сосед, пока жетоны не вскрыты.',
      'Побеждает тот, кто захватит больше земель и удержит их до конца раунда. Партия укладывается в час — редкость для «военной» настолки.'
    ],
    mechanics: ['Скрытые приказы', 'Контроль территорий', 'Блеф'],
    why: 'Напряжение, как в покере, и карта, которую хочется рассматривать.'
  },
  {
    slug: 'zverobukvy',
    title: 'Зверобуквы',
    sub: '',
    genre: 'Детям',
    genreKey: 'kids',
    players: '2–5',
    time: '15–30',
    age: '4+',
    complexity: 1,
    author: '',
    publisher: 'Банда умников',
    tagline: 'Звери разбежались по буквам: находите слова, пока не убежал последний.',
    about: [
      'Веера карточек и игровое поле: нужно быстрее всех найти буквы, из которых складывается слово.',
      'Три уровня сложности — от узнавания букв до беглого чтения. Играть можно вдвоём и большой компанией.'
    ],
    mechanics: ['Чтение', 'Внимание', 'Скорость'],
    why: 'Ставит чтение на автомат: ребёнок собирает слова, не замечая, что тренируется.'
  },
  {
    slug: 'rails-to-north',
    title: 'Великий Западный Путь: Дорога на Север',
    sub: 'Great Western Trail: Rails to the North',
    genre: 'Евро',
    genreKey: 'euro',
    players: '2–4',
    time: '75–150',
    age: '12+',
    complexity: 4,
    author: 'Александр Пфистер',
    publisher: 'Eggertspiele · «Звезда»',
    kind: 'Дополнение',
    tagline: 'Дополнение к GWT: новые станции, железная дорога и северные города.',
    about: [
      '«Дорога на Север» расширяет карту на север: появляются ветки железной дороги, станции и новые способы заработать на перегоне скота.',
      'Дополнение усиливает движок базы и подталкивает к более рискованным маршрутам. Нужна базовая коробка «Великого Западного Пути».'
    ],
    mechanics: ['Дополнение', 'Движок', 'Маршруты'],
    why: 'Для тех, кто уже освоил базу: добавляет стратегический слой, не ломая любимый движок.'
  },
  {
    slug: 'burgundy',
    title: 'Замки Бургундии',
    sub: 'The Castles of Burgundy',
    genre: 'Евро',
    genreKey: 'euro',
    players: '2–4',
    time: '60–90',
    age: '12+',
    complexity: 3,
    author: 'Штефан Фельд',
    publisher: 'Ravensburger · «Мир Хобби»',
    tagline: 'Стройте герцогство из тайлов: кубики решают, что можно взять, вы — куда это поставить.',
    about: [
      'Классический евро Штефана Фельда: бросаете два кубика и ищете, как эффективнее использовать выпавшие числа.',
      'Планшет — мозаика из городов, пастбищ, рудников и знаний. Каждый тайл усиливает следующий, и к концу партии герцогство работает как часы.'
    ],
    mechanics: ['Кубики', 'Выкладывание тайлов', 'Комбо'],
    why: 'Мастер-класс по «умным» решениям: каждый ход — маленькая головоломка без единой лишней детали.'
  },
  {
    slug: 'chitay-hvatay',
    title: 'Читай-Хватай English',
    sub: '',
    genre: 'Детям',
    genreKey: 'kids',
    players: '2–6',
    time: '15–30',
    age: '6+',
    complexity: 1,
    author: '',
    publisher: 'Банда умников',
    tagline: 'Хватай карточку первым — если успел прочитать английское слово.',
    about: [
      'Ведущий называет слово, а игроки ищут картинку с ним. Простые правила и три уровня — от первых слов до уверенного чтения по-английски.',
      'В коробке два варианта игры: на скорость и на внимательность — подойдёт и шумной компании, и спокойному занятию вдвоём.'
    ],
    mechanics: ['Чтение', 'Английский', 'Скорость'],
    why: 'Английский без урока: слова запоминаются через картинки и азарт, а не через словарь.'
  },
  {
    slug: 'gwt',
    title: 'Великий Западный Путь',
    sub: 'Great Western Trail',
    genre: 'Евро',
    genreKey: 'euro',
    players: '2–4',
    time: '75–150',
    age: '12+',
    complexity: 4,
    author: 'Александр Пфистер',
    publisher: 'Eggertspiele · «Звезда»',
    tagline: 'Гоните скот из Техаса в Канзас: колода, коровы и соперники на том же тракте.',
    about: [
      'Александр Пфистер собрал пазл: вы ведёте стадо, строите маршрут и управляете колодой, которая одновременно и есть ваши действия.',
      'Каждый доставленный бык — шаг к Канзас-Сити, где ждут деньги, задачи и новые станции. Ошибка в темпе стоит дороже, чем плохая карта.'
    ],
    mechanics: ['Deck-building', 'Движение по карте', 'Оптимизация'],
    why: 'Один из самых цельных движков в современном евро: понятная цель, много путей и почти никакой случайности.'
  },
  {
    slug: 'brass',
    title: 'Brass: Бирмингем',
    sub: 'Brass: Birmingham',
    genre: 'Евро',
    genreKey: 'euro',
    players: '2–4',
    time: '120–180',
    age: '14+',
    complexity: 4,
    author: 'Мартин Уоллас',
    publisher: 'Roxley',
    tagline: 'Постройте империю в Бирмингеме: уголь, хлопок, каналы и железо.',
    about: [
      'Бирмингем — про экономику, а не про удачу: вы строите промышленность и продаёте продукцию. Важно не только что построить, но и сколько это стоит — и кому вы этим открыли путь.',
      'Две эпохи, общие рынки и жёсткая конкуренция за ресурсы. Партия длинная, но время за столом пролетает незаметно.'
    ],
    mechanics: ['Экономика', 'Сеть', 'Планирование'],
    why: 'Жёсткий, умный и невероятно красивый евро. Лучший выбор для тех, кто любит думать за столом.'
  },
  {
    slug: 'industry',
    title: 'Индустрия',
    sub: '',
    genre: 'Евро',
    genreKey: 'euro',
    players: '2–4',
    time: '30–60',
    age: '12+',
    complexity: 3,
    author: 'Иван Лашин',
    publisher: 'Hobby World',
    tagline: 'Заводы, конвейеры и рабочие: соберите производство быстрее конкурентов.',
    about: [
      'Российское евро про промышленность: вы нанимаете рабочих, закупаете ресурсы и запускаете фабрики.',
      'Главный ресурс — действия, которых всегда меньше, чем хочется. Компактная коробка, злые решения и партия на час.'
    ],
    mechanics: ['Размещение рабочих', 'Экономика', 'Оптимизация'],
    why: 'Редкий пример «производственной» темы без лишних условностей — и один из лучших российских евро.'
  },
  {
    slug: 'star-realms',
    title: 'Звёздные империи',
    sub: 'Star Realms',
    genre: 'Дуэли',
    genreKey: 'duel',
    players: '2',
    time: '20',
    age: '12+',
    complexity: 2,
    author: 'Роберт Догерти, Дарвин Касл',
    publisher: 'Wise Wizard Games · Hobby World',
    kind: 'Подарочное издание',
    tagline: 'Колода — ваш флот: стройте звездолёты и уничтожайте базу соперника.',
    about: [
      'Компактный deck-building: из карт-кораблей и баз вы собираете колоду, которая покупает сама себя.',
      'Каждый ход — новые корабли, а жизнь соперника — счётчик, который неумолимо уменьшается. Подарочное издание добавляет карты и большие планшеты.'
    ],
    mechanics: ['Deck-building', 'Дуэль', 'Комбо'],
    why: 'Идеальный способ узнать, что такое deck-building: две колоды, двадцать минут, никаких сложных правил.'
  },
  {
    slug: 'provinces',
    title: 'Враждующие провинции',
    sub: 'Walczące Prowincje',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–4',
    time: '20–40',
    age: '10+',
    complexity: 2,
    author: '',
    publisher: 'Hobby Japan · Rebel',
    tagline: 'Самураи, замки и тайные приказы: возьмите под контроль одиннадцать провинций.',
    about: [
      'Провинции Японии делят самурайские кланы: вы выкладываете карты, чтобы захватывать замки и перекрывать чужие приказы.',
      'Короткая, тактическая и очень злая игра с азиатским оформлением: партия за двадцать минут, а обид — на неделю.'
    ],
    mechanics: ['Контроль территорий', 'Комбинации', 'Блеф'],
    why: 'Вся стратегическая война укладывается в двадцать минут — и каждый ход бьёт по чьим-то планам.'
  },
  {
    slug: 'arnak',
    title: 'Арнак: Руины острова',
    sub: 'Lost Ruins of Arnak',
    genre: 'Евро',
    genreKey: 'euro',
    players: '1–4',
    time: '30–120',
    age: '12+',
    complexity: 3,
    author: 'Mín & Elwen',
    publisher: 'Czech Games Edition · GaGa Games',
    tagline: 'Экспедиция в джунгли: исследуйте остров, собирайте ресурсы и разгадывайте тайны храма.',
    about: [
      'Смесь deck-building и размещения рабочих: вы отправляете исследователей в джунгли, находите артефакты и продвигаетесь по храму.',
      'Каждая карта — одновременно ресурс, действие и возможность. Чем глубже в храм, тем выше ставки и тем интереснее решения.'
    ],
    mechanics: ['Deck-building', 'Размещение рабочих', 'Исследование'],
    why: 'Одна из самых красивых игр последних лет: многослойная, но логичная, с настоящим чувством открытия.'
  },
  {
    slug: 'knight-story',
    title: 'История рыцаря',
    sub: '',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '1–4',
    time: '30–120',
    age: '13+',
    complexity: 2,
    author: '',
    publisher: 'Hobby World',
    tagline: 'Турниры, интриги и честь: пробейтесь к титулу на глазах у знати.',
    about: [
      'Игра о рыцарском турнире: подготовка, поединки и борьба за благосклонность знати.',
      'Каждый раунд — новый турнир, а между ними нужно успеть набрать поддержку, ресурсы и репутацию. Есть режим для одиночной партии.'
    ],
    mechanics: ['Кубики', 'Набор карт', 'Турнир'],
    why: 'Средневековая тема без пафоса: понятная гонка за титулом с приятным тактильным столом.'
  },
  {
    slug: 'nimmt',
    title: 'Корова 006',
    sub: '6 nimmt!',
    genre: 'Вечеринка',
    genreKey: 'party',
    players: '2–10',
    time: '20–30',
    age: '8+',
    complexity: 1,
    author: 'Вольфганг Крамер',
    publisher: 'Amigo · «Стиль жизни»',
    tagline: 'Возьмите карту — и постарайтесь не собрать шестую корову.',
    about: [
      'Сто карт с числами от 1 до 104, четыре ряда и одно правило: карта идёт в ряд, к которому ближе всего.',
      'Кто забирает ряд — получает штрафные очки. Правила объясняются за минуту, а крики начинаются с первого штрафа.'
    ],
    mechanics: ['Числа', 'Сброс карт', 'Вечеринка'],
    why: 'Лучшая игра «на пять минут после ужина»: правила усваиваются с первого хода.'
  },
  {
    slug: 'samurai',
    title: 'Маленькие империи. Самураи',
    sub: 'Small Samurai Empires',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–4',
    time: '45–90',
    age: '13+',
    complexity: 3,
    author: 'Иван Лашин',
    publisher: 'Crowd Games',
    tagline: 'Даймё, самураи и приказы: соберите армию и объедините Японию.',
    about: [
      'Вы — даймё, который борется за власть в феодальной Японии. Нанимайте самураев, отдавайте приказы и захватывайте провинции.',
      'На поле — десятки фигурок и тайные приказы соперников. Большая стратегия в маленькой коробке, партия — около часа.'
    ],
    mechanics: ['Контроль территорий', 'Приказы', 'Асимметрия'],
    why: 'Война, дипломатия и красивые фигурки за один вечер.'
  },
  {
    slug: 'scythe',
    title: 'Серп',
    sub: 'Scythe',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '1–5',
    time: '90–120',
    age: '14+',
    complexity: 3,
    author: 'Джейми Стегмайер',
    publisher: 'Stonemaier Games · Crowd Games',
    tagline: 'Альтернативная Европа 1920-х: фермеры, мехи и борьба за фабрику.',
    about: [
      '«Серп» — это не про войну, а про развитие: вы строите ферму, нанимаете рабочих и постепенно выводите на поле мехов.',
      'Победа достаётся тому, кто лучше сбалансирует экономику и амбиции. Асимметричные фракции и планшеты делают каждую партию непохожей на предыдущую.'
    ],
    mechanics: ['Асимметрия', 'Движок', 'Контроль территорий'],
    why: 'Одна из самых узнаваемых игр десятилетия: глубокая, красивая и удивительно спокойная для такой темы.'
  },
  {
    slug: 'war-chest',
    title: 'Сундук войны',
    sub: 'War Chest',
    genre: 'Дуэли',
    genreKey: 'duel',
    players: '2–4',
    time: '30–60',
    age: '10+',
    complexity: 2,
    author: 'Тревор Бенджамин, Дэвид Томпсон',
    publisher: 'AEG · Hobby World',
    tagline: 'Мешок с фишками, отряды и тактика: соберите армию из четырёх юнитов.',
    about: [
      'Каждый отряд — это фишка в вашем мешке: вы тянете их вслепую и используете для действий.',
      'Простая система, но глубокая тактика: важно не только что выпало, но и что вы оставили в мешке. Есть режим для четырёх игроков — командами.'
    ],
    mechanics: ['Мешок фишек', 'Тактика', 'Контроль точек'],
    why: 'Тактическая дуэль без кубиков и карт: чистая стратегия в компактной коробке.'
  },
  {
    slug: 'magical-athlete',
    title: 'Магические атлеты',
    sub: 'Magical Athlete',
    genre: 'Для вечеринок',
    genreKey: 'party',
    players: '2–6',
    time: '30',
    age: '6+',
    complexity: 1,
    author: 'Такаси Исида, Ричард Гарфилд',
    publisher: 'CMYK · Crowd Games',
    tagline: 'Безумные забеги разношёрстных бегунов: бросайте кубики и ломайте правила гонки.',
    about: [
      'Культовая японская гонка, обновлённая Ричардом Гарфилдом. Перед стартом игроки набирают команду из абсурдных бегунов — от Кентавра и Банана до Учёного-ракетчика — каждый из которых обладает уникальной, ломающей игру способностью.',
      'В каждом из четырёх заездов вы тайно выбираете одного атлета, бросаете кубик и двигаетесь к финишу, пока вокруг срабатывают цепные реакции способностей соперников.'
    ],
    mechanics: ['Кубики', 'Гонка', 'Драфт', 'Уникальные способности'],
    why: 'Максимальный хаос и смех за столом при элементарных правилах: победить может даже тот, кто весь забег полз позади.'
  },
  {
    slug: 'lignum-raskol',
    title: 'Lignum. Раскол',
    sub: 'Lignum: The Shattering',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–4',
    time: '90',
    age: '16+',
    complexity: 3,
    author: 'Кубы и Кости',
    publisher: 'Кубы и Кости',
    tagline: 'Жёсткая борьба за свет и территории внутри гигантского древнего дерева.',
    about: [
      'Мрачное фэнтези от российских разработчиков: единая цивилизация внутри старого древа распалась на враждующие фракции, которые сражаются за выживание и контроль над этажами.',
      'В основе лежит необычный колодострой с жёстким лимитом в 10 карт без возможности их сброса, кризисный менеджмент света и азартные бои с контролируемым элементом случайности.'
    ],
    mechanics: ['Контроль территорий', 'Колодострой', 'Управление ресурсами', 'Асимметричные фракции'],
    why: 'Атмосферный отечественный ареаконтрол с высокой ценой ошибки и необычной механикой лимитированной колоды.'
  },
  {
    slug: 'citadels-deluxe',
    title: 'Цитадели Делюкс',
    sub: 'Citadels',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–8',
    time: '30–60',
    age: '10+',
    complexity: 2,
    author: 'Бруно Файдутти',
    publisher: 'Z-Man Games · Hobby World',
    kind: 'Подарочное издание',
    tagline: 'Постройте самый богатый средневековый город, угадывая роли и переигрывая соперников.',
    about: [
      'Расширенное издание мирового хита Бруно Файдутти, куда вошли базовая игра, дополнение «Тёмный город», а также новые персонажи и кварталы. Каждый раунд игроки тайно разбирают роли: сегодня вы грабите казну в обличье Вора, а завтра возводите величественные соборы как Зодчий.',
      'Партия строится на психологии, блефе и чтении оппонентов: важно не только копить золото на дорогие постройки, но и вовремя уводить своего персонажа из-под удара Ассасина или Кондотьера.'
    ],
    mechanics: ['Скрытые роли', 'Драфт', 'Блеф', 'Градостроение'],
    why: 'Эталонная игра на блеф и просчёт соперников, которая одинаково хорошо работает как в дуэли, так и в большой компании до восьми человек.'
  },
  {
    slug: 'stone-age',
    title: 'Каменный век',
    sub: 'Stone Age',
    genre: 'Семейные',
    genreKey: 'family',
    players: '2–4',
    time: '60–90',
    age: '10+',
    complexity: 2,
    author: 'Михаэль Туммельхоффер',
    publisher: 'Hans im Glück · Hobby World',
    tagline: 'Возглавьте первобытное племя: добывайте ресурсы, стройте хижины и двигайте прогресс.',
    about: [
      'Классическая семейная евростратегия: каждый ход вы отправляете соплеменников на охоту, в лес, глиняный карьер или золотую жилу. Добыча ресурсов зависит от броска кубиков в кожаном стаканчике и уровня ваших орудий труда.',
      'Помимо строительства хижин и сбора карт цивилизации, вождю нельзя забывать о пропитании общины и развитии земледелия — голодное племя быстро теряет победные очки.'
    ],
    mechanics: ['Размещение рабочих', 'Кубики', 'Сбор сетов', 'Управление ресурсами'],
    why: 'Идеальная точка входа в мир экономических стратегий: понятные правила, азартные броски и тактильные деревянные компоненты.'
  },
  {
    slug: 'pandemic',
    title: 'Пандемия',
    sub: 'Pandemic',
    genre: 'Кооперативные',
    genreKey: 'coop',
    players: '2–4',
    time: '45',
    age: '8+',
    complexity: 2,
    author: 'Мэтт Ликок',
    publisher: 'Z-Man Games · Стиль Жизни',
    tagline: 'Спасите человечество от четырёх смертельных вирусов, работая в одной команде.',
    about: [
      'Эталонная кооперативная игра Мэтта Ликока, где все игроки за столом действуют сообща против самой игры. Каждый участник получает роль специалиста — врача, учёного, диспетчера или инженера — с уникальными способностями.',
      'Вам предстоит летать между мировыми столицами, сдерживать вспышки инфекций и собирать карты для изобретения четырёх вакцин, пока колода эпидемий не привела планету к катастрофе.'
    ],
    mechanics: ['Кооператив', 'Управление рукой', 'Очки действий', 'Уникальные роли'],
    why: 'Лучшая игра для знакомства с кооперативным жанром: напряжение растёт с каждым ходом, а победа ощущается по-настоящему общей.'
  },
  {
    slug: 'formula-d',
    title: 'Формула D',
    sub: 'Formula D',
    genre: 'Семейные',
    genreKey: 'family',
    players: '2–10',
    time: '60',
    age: '8+',
    complexity: 2,
    author: 'Лоран Лавор, Эрик Рэндалл',
    publisher: 'Asmodee · Стиль Жизни',
    tagline: 'Переключайте передачи, входите в виражи на грани фола и берегите тормоза болида.',
    about: [
      'Культовый настольный автосимулятор с двумя трассами на выбор — официальным гран-при Монако и ночными уличными гонками. У каждого болида есть шесть передач, и каждой соответствует свой многогранный кубик с особым диапазоном скорости.',
      'Побеждает не самый везучий, а тот, кто грамотно рассчитывает тормозной путь перед крутыми поворотами и вовремя заезжает на пит-стоп, чтобы не сжечь двигатель и шины.'
    ],
    mechanics: ['Кубики', 'Гонка', 'Испытание удачи', 'Движение по клеткам'],
    why: 'Редкая игра, в которую одинаково азартно играть как вдвоём, так и огромной компанией до десяти человек.'
  },
  {
    slug: 'bunny-kingdom',
    title: 'Королевство кроликов',
    sub: 'Bunny Kingdom',
    genre: 'Семейные',
    genreKey: 'family',
    players: '2–4',
    time: '40–60',
    age: '10+',
    complexity: 2,
    author: 'Ричард Гарфилд',
    publisher: 'IELLO · GaGa Games',
    tagline: 'Осваивайте сказочные земли, объединяйте феоды и собирайте золотые морковки.',
    about: [
      'Яркая семейная стратегия от Ричарда Гарфилда, где вы возглавляете клан ушастых лордов. Каждый из четырёх раундов игроки выбирают по две карты с руки, а остальные передают по кругу — так вы занимаете клетки на большом поле-сетке, строите замки и добываете ресурсы.',
      'Главная цель — объединять соседние клетки с кроликами в крупные феоды и припрятывать тайные свитки с заданиями, которые переворачивают счёт при финальном подсчёте.'
    ],
    mechanics: ['Драфт', 'Контроль территорий', 'Сбор сетов', 'Тайные цели'],
    why: 'Уютная и неконфликтная стратегия с отличным оформлением и горой пластиковых фигурок кроликов и городов.'
  },
  {
    slug: 'small-world',
    title: 'Маленький мир',
    sub: 'Small World',
    genre: 'Стратегии',
    genreKey: 'strategy',
    players: '2–5',
    time: '40–80',
    age: '8+',
    complexity: 2,
    author: 'Филипп Кейартс',
    publisher: 'Days of Wonder · Hobby World',
    tagline: 'Захватывайте тесный фэнтезийный мир, комбинируя причудливые народы и особые силы.',
    about: [
      'Динамичная игра на контроль территорий, где десятки сказочных рас — от летающих великанов до болотных колдунов — борются за место под солнцем. Комбинации народов и способностей каждый раз случайны, поэтому партии никогда не повторяются.',
      'Главная фишка в том, что любой народ со временем истощает силы: побеждает тот, кто вовремя отправит свою империю «в упадок» и поведёт в бой новую расу.'
    ],
    mechanics: ['Контроль территорий', 'Уникальные способности', 'Драфт', 'Кубики'],
    why: 'Азартный и понятный «варгейм без обид», где смена народов держит интригу до самого финального хода.'
  }
];

/* ---------- 2. Жанры ---------- */
/* key — значение в data-genre и в game.genreKey, label — текст на пилюле. */
const GENRES = [
  { key: 'all', label: 'Все игры' },
  { key: 'euro', label: 'Евро' },
  { key: 'strategy', label: 'Стратегии' },
  { key: 'duel', label: 'Дуэли' },
  { key: 'family', label: 'Семейные' },
  { key: 'party', label: 'Вечеринка' },
  { key: 'coop', label: 'Кооператив' },
  { key: 'kids', label: 'Детям' }
];

/* ---------- 3. Состояние интерфейса ---------- */
/* Один объект на все фильтры: так проще понять, «что сейчас выбрано»,
   и легко сбросить всё разом. */
const state = {
  genre: 'all',      // ключ активной пилюли
  query: '',         // текст в поле поиска
  sort: 'featured',  // значение select
  page: 1            // текущая страница каталога
};

/* Сколько карточек показываем на одной странице: 3 ряда по 4 в сетке. */
const PAGE_SIZE = 12;

/* ---------- 4. Утилиты ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/* Приводим строку к «поисковому» виду: нижний регистр, ё → е, без кавычек,
   повторные пробелы — в один. Так «Серп» и «серп» находятся одинаково. */
const norm = (value) =>
  String(value)
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[«»"'’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/* 1 → "01": номер карточки всегда из двух цифр. */
const pad = (number) => String(number).padStart(2, '0');

/* "30–60" → 30: первое число строки. Нужно для сортировки по длительности. */
const firstNumber = (value) => {
  const match = String(value).match(/\d+/);
  return match ? Number(match[0]) : 0;
};

/* Иконка из SVG-спрайта: вставляется как строка в шаблон карточки. */
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/* Индикатор сложности: рисуем четыре точки, закрашиваем complexity штук. */
const dots = (value) => {
  let out = `<span class="dots" role="img" aria-label="Сложность ${value} из 4">`;
  for (let i = 1; i <= 4; i += 1) out += `<i class="${i <= value ? 'on' : ''}"></i>`;
  return `${out}</span>`;
};

/* Сравнение русских названий: Collator учитывает регистр и «ё» лучше, чем > <. */
const byTitle = new Intl.Collator('ru', { sensitivity: 'base' });

/* Живой поиск не должен перерисовывать сетку на каждую букву:
   обработчик запоминает последний вызов и срабатывает через delay мс. */
function debounce(callback, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

/* ---------- 5. Подготовка данных ---------- */
/* Добавляем к каждой игре то, что нужно интерфейсу:
   no — номер «01», index — исходный порядок (для сортировок),
   search — одна строка со всеми словами, по которым ищем. */
GAMES.forEach((game, index) => {
  game.no = pad(index + 1);
  game.index = index;
  game.search = norm(
    [game.title, game.sub, game.genre, game.tagline, game.author, game.publisher, ...game.mechanics].join(' ')
  );
});

/* ---------- 6. Элементы страницы ---------- */
const grid = $('#grid');
const filters = $('#filters');
const searchInput = $('#search');
const sortSelect = $('#sort');
const countEl = $('#result-count');
const resetBtn = $('#reset');
const emptyEl = $('#empty');
const emptyReset = $('#empty-reset');
const pagerEl = $('#pager');

const modal = $('#modal');
const modalDialog = $('.modal__dialog');
const modalContent = $('.modal__scroll');
const modalImg = $('#modal-img');
const modalKind = $('#modal-kind');
const modalGenre = $('#modal-genre');
const modalTitle = $('#modal-title');
const modalSub = $('#modal-sub');
const modalLead = $('#modal-lead');
const modalSpecs = $('#modal-specs');
const modalCopy = $('#modal-copy');
const modalChips = $('#modal-chips');
const modalWhy = $('#modal-why');
const modalPublisher = $('#modal-publisher');
const modalCounter = $('#modal-counter');

/* Номер открытой игры и кнопка, на которую вернём фокус после закрытия. */
let modalIndex = 0;
let lastFocus = null;

/* ---------- 7. Жанры: счётчики и пилюли ---------- */
/* Игры, прошедшие поиск, но без учёта жанра. По ним считаем счётчики:
   цифра на пилюле всегда показывает, сколько игр найдётся, если её нажать. */
function searchMatches() {
  const query = norm(state.query);
  if (!query) return GAMES;
  return GAMES.filter((game) => game.search.includes(query));
}

function countForGenre(key) {
  const matches = searchMatches();
  if (key === 'all') return matches.length;
  return matches.filter((game) => game.genreKey === key).length;
}

/* Пилюли пересобираются при каждом изменении: и активное состояние,
   и счётчики берутся из данных, а не из разметки. */
function renderFilters() {
  filters.innerHTML = GENRES.map((genre) => {
    const active = state.genre === genre.key;
    return `
      <button class="chip${active ? ' is-active' : ''}" type="button"
        data-genre="${genre.key}" aria-pressed="${active}">
        ${genre.label}<span>${countForGenre(genre.key)}</span>
      </button>
    `;
  }).join('');
}

/* ---------- 8. Фильтр, сортировка, сетка и страницы ---------- */
/* Главный конвейер: .filter() → .sort() → .map().
   filter() возвращает новый массив, поэтому sort() не меняет GAMES. */
function getVisibleGames() {
  const query = norm(state.query);

  const list = GAMES.filter((game) => {
    const byGenre = state.genre === 'all' || game.genreKey === state.genre;
    const byQuery = !query || game.search.includes(query);
    return byGenre && byQuery;
  });

  switch (state.sort) {
    case 'alpha':
      list.sort((a, b) => byTitle.compare(a.title, b.title));
      break;
    case 'complexity-asc':
      list.sort((a, b) => a.complexity - b.complexity || a.index - b.index);
      break;
    case 'complexity-desc':
      list.sort((a, b) => b.complexity - a.complexity || a.index - b.index);
      break;
    case 'time':
      list.sort((a, b) => firstNumber(a.time) - firstNumber(b.time) || a.index - b.index);
      break;
    default:
      /* featured — «как в массиве»: рекомендуемый порядок задаём руками */
      break;
  }

  return list;
}

/* Шаблон одной карточки: сюда приходят данные игры, наружу — строка HTML. */
function cardTemplate(game) {
  return `
    <article class="card" data-slug="${game.slug}">
      <div class="card__media">
        <img src="./assets/img/games/${game.slug}.webp" alt="Коробка игры «${game.title}»"
          width="760" height="760">
        ${game.kind ? `<span class="card__kind">${game.kind}</span>` : ''}
        <span class="card__arrow">${icon('arrow')}</span>
      </div>
      <div class="card__body">
        <div class="card__top">
          <span class="tag tag--${game.genreKey}">${game.genre}</span>
          <span class="card__num">${game.no}</span>
        </div>
        <h3>${game.title}</h3>
        <p class="card__tagline">${game.tagline}</p>
        <div class="card__meta">
          <span>${icon('users')}${game.players}</span>
          <span>${icon('clock')}${game.time} мин</span>
          <span class="card__age">${game.age}</span>
          ${dots(game.complexity)}
        </div>
      </div>
      <button class="card__open" type="button" data-open="${game.slug}"
        aria-label="Открыть карточку: ${game.title}"></button>
    </article>
  `;
}

/* Номера страниц для пейджера. Пока страниц мало — показываем все,
   когда много — первую, последнюю и соседние с текущей, с многоточием. */
function pageNumbers(totalPages, current) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const visible = new Set([1, totalPages, current - 1, current, current + 1]);
  const sorted = [...visible].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);

  const result = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) result.push('…');
    result.push(page);
  });
  return result;
}

function renderPager(totalPages) {
  pagerEl.hidden = totalPages <= 1;

  const numbers = pageNumbers(totalPages, state.page).map((page) => {
    if (page === '…') {
      return '<span class="pager__gap" aria-hidden="true">…</span>';
    }
    const active = page === state.page;
    return `
      <button class="pager__num${active ? ' is-active' : ''}" type="button" data-page="${page}"
        aria-label="Страница ${page}"${active ? ' aria-current="page"' : ''}>${page}</button>
    `;
  }).join('');

  const last = state.page >= totalPages;
  pagerEl.innerHTML = `${numbers}
    <button class="pager__next" type="button" data-page="${state.page + 1}"${last ? ' disabled' : ''}>
      Старее ${icon('arrow')}
    </button>`;
}

function renderGrid() {
  const list = getVisibleGames();
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  state.page = Math.min(Math.max(1, state.page), totalPages);

  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  grid.innerHTML = pageItems.map(cardTemplate).join('');
  emptyEl.hidden = list.length > 0;

  /* Счётчик «Показано X из Y»: X — на этой странице, Y — сколько нашлось всего. */
  countEl.innerHTML = `Показано <b>${pageItems.length}</b> из ${list.length}`;

  renderPager(totalPages);

  /* Кнопка сброса нужна только когда хоть что-то выбрано. */
  const changed = state.genre !== 'all' || state.query.trim() !== '' || state.sort !== 'featured';
  resetBtn.hidden = !changed;
}

/* ---------- 9. Модальное окно ---------- */
/* Разметка окна одна и та же — меняем только текст и картинку. */
function renderModal() {
  const game = GAMES[modalIndex];
  if (!game) return;

  modalImg.src = `./assets/img/games/${game.slug}.webp`;
  modalImg.alt = `Коробка игры «${game.title}»`;

  /* Плашка «Дополнение» есть не у всех игр. */
  modalKind.hidden = !game.kind;
  modalKind.textContent = game.kind || '';

  modalGenre.textContent = `${game.genre} · ${game.no}`;
  modalTitle.textContent = game.title;
  modalSub.textContent = game.sub || '';
  modalLead.textContent = game.tagline;

  modalSpecs.innerHTML = `
    <div class="spec"><dt>Игроки</dt><dd>${game.players}</dd></div>
    <div class="spec"><dt>Время</dt><dd>${game.time} мин</dd></div>
    <div class="spec"><dt>Возраст</dt><dd>${game.age}</dd></div>
    <div class="spec"><dt>Сложность</dt><dd>${dots(game.complexity)}</dd></div>
  `;

  modalCopy.innerHTML = game.about.map((paragraph) => `<p>${paragraph}</p>`).join('');
  modalChips.innerHTML = game.mechanics.map((item) => `<span>${item}</span>`).join('');

  modalWhy.innerHTML = `<span class="why__label">Почему стоит</span><p>${game.why}</p>`;

  /* Автор и издатель могут совпадать — тогда не повторяем одну и ту же строку. */
  const credits = [...new Set([game.author, game.publisher].filter(Boolean))];
  modalPublisher.textContent = credits.join(' · ');
  modalCounter.textContent = `${pad(modalIndex + 1)} / ${pad(GAMES.length)}`;

  /* Каждую новую игру читаем с начала, а не с прокрученного места.
     Прокручивается только текстовая часть: подвал со стрелками всегда на месте. */
  modalContent.scrollTop = 0;
}

function openGame(slug) {
  const index = GAMES.findIndex((game) => game.slug === slug);
  if (index < 0) return;

  modalIndex = index;
  renderModal();

  if (modal.hidden) {
    lastFocus = document.activeElement;
    modal.hidden = false;                          // снимаем атрибут hidden
    document.documentElement.classList.add('is-locked'); // запрет прокрутки страницы
  }

  $('.modal__close').focus();
}

function closeModal() {
  if (modal.hidden) return;

  modal.hidden = true;
  document.documentElement.classList.remove('is-locked');

  /* Возвращаем фокус туда, откуда окно открыли: так удобнее с клавиатуры. */
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  lastFocus = null;
}

/* Листание по кругу: после последней игры снова первая. */
function stepModal(direction) {
  modalIndex = (modalIndex + direction + GAMES.length) % GAMES.length;
  renderModal();
}

/* ---------- 10. События ---------- */
/* Делегирование: один обработчик на контейнер вместо семи на кнопки.
   Работает и для пилюль, которые перерисовываются после каждого клика. */
filters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-genre]');
  if (!chip) return;

  const key = chip.dataset.genre;
  state.genre = key;
  state.page = 1; // новый фильтр — снова первая страница
  renderFilters();
  renderGrid();

  /* Пилюли только что пересозданы — старой кнопки в документе больше нет,
     фокус потерялся бы. Возвращаем его на выбранную пилюлю. */
  const next = filters.querySelector(`[data-genre="${key}"]`);
  if (next) next.focus();
});

/* Живой поиск: input срабатывает на каждую букву, поэтому ставим задержку. */
const applyQuery = debounce((value) => {
  state.query = value;
  state.page = 1; // новый запрос — снова первая страница
  renderFilters(); // счётчики жанров тоже зависят от запроса
  renderGrid();
}, 120);

searchInput.addEventListener('input', (event) => applyQuery(event.target.value));

sortSelect.addEventListener('change', (event) => {
  state.sort = event.target.value;
  state.page = 1; // другая сортировка — снова первая страница
  renderGrid();
});

function resetAll() {
  state.genre = 'all';
  state.query = '';
  state.sort = 'featured';
  state.page = 1;

  searchInput.value = '';
  sortSelect.value = 'featured';

  renderFilters();
  renderGrid();
}

resetBtn.addEventListener('click', resetAll);
emptyReset.addEventListener('click', resetAll);

/* Клик по карточке ловим на сетке: карточки созданы динамически,
   вешать обработчик на каждую не нужно. */
grid.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-open]');
  if (!opener) return;
  openGame(opener.dataset.open);
});

/* Постраничная навигация: один обработчик на весь пейджер, как и у сетки. */
pagerEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-page]');
  if (!button || button.disabled) return;

  const page = Number(button.dataset.page);
  if (page === state.page) return;

  state.page = page;
  renderGrid();

  /* После перелистывания возвращаемся к началу каталога, иначе можно оказаться
     в середине новой страницы. */
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* Закрытие: крестик и тёмный фон помечены data-close. */
$$('[data-close]').forEach((node) => node.addEventListener('click', closeModal));

/* Клик по пустому полю вокруг окна тоже закрывает его. */
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

$('#modal-prev').addEventListener('click', () => stepModal(-1));
$('#modal-next').addEventListener('click', () => stepModal(1));

/* Клавиатура: Esc — закрыть, ← → — листать, Tab — не выпускать фокус из окна. */
document.addEventListener('keydown', (event) => {
  if (modal.hidden) return;

  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  if (event.key === 'ArrowLeft') {
    stepModal(-1);
    return;
  }

  if (event.key === 'ArrowRight') {
    stepModal(1);
    return;
  }

  if (event.key === 'Tab') {
    const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modalDialog)
      .filter((node) => !node.disabled && node.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* ---------- 11. Старт ---------- */
/* Первый рендер: пилюли со счётчиками и карточки каталога. */
renderFilters();
renderGrid();

/* Бонус: ссылка вида index.html?game=arnak сразу открывает нужную карточку. */
const deepLink = new URLSearchParams(window.location.search).get('game');
if (deepLink && GAMES.some((game) => game.slug === deepLink)) {
  openGame(deepLink);
}
