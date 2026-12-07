/* ============================================
   БОСССЕР — app.js
   ============================================ */
(() => {
  'use strict';

  // ---------- DATA ----------
  const MOVIES = [
    { id:'sintel', title:'Синтел', year:2010, type:'movie', genres:['Фэнтези','Приключения','Драма'], rating:7.8, age:'12+', duration:'14 мин', country:'Нидерланды', desc:'Девушка по имени Синтел отправляется в опасное путешествие, чтобы вернуть своего друга — маленького дракончика. Короткометражный фильм студии Blender, доступный бесплатно.', poster:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sintel_poster.jpg/500px-Sintel_poster.jpg', backdrop:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Sintel_poster.jpg/1280px-Sintel_poster.jpg', trailer:'eRsGyueVLvQ', watch:{type:'mp4', url:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', label:'Бесплатно'}, trending:72, free:true },
    { id:'bbb', title:'Большой кролик Бак', year:2008, type:'cartoon', genres:['Мультфильм','Комедия','Приключения'], rating:7.5, age:'0+', duration:'10 мин', country:'Нидерланды', desc:'Огромный добродушный кролик сталкивается с тремя вредными грызунами. Легендарный открытый мультфильм Blender Foundation — можно смотреть прямо на сайте.', poster:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/500px-Big_buck_bunny_poster_big.jpg', backdrop:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/1280px-Big_buck_bunny_poster_big.jpg', trailer:'aqz-KE-bpKQ', watch:{type:'mp4', url:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', label:'Бесплатно'}, trending:70, free:true },
    { id:'tos', title:'Слёзы стали', year:2012, type:'movie', genres:['Фантастика','Боевик','Драма'], rating:7.2, age:'12+', duration:'12 мин', country:'Нидерланды', desc:'Группа воинов и учёных пытается выжить в мире будущего, где люди и роботы оказались по разные стороны конфликта. Открытый фильм Blender.', poster:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png', backdrop:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/1280px-Tos-poster.png', trailer:'R6MlUcmOul8', watch:{type:'mp4', url:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', label:'Бесплатно'}, trending:68, free:true },

    { id:'dune2', kp:'4540126', title:'Дюна: Часть вторая', year:2024, type:'movie', genres:['Фантастика','Приключения','Драма'], rating:8.6, age:'12+', duration:'2ч 46м', country:'США', desc:'Пол Атрейдес объединяется с Чани и фременами, чтобы отомстить заговорщикам, уничтожившим его семью. Ему предстоит сделать выбор между любовью всей жизни и судьбой известной вселенной.', poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', trailer:'Way9Dexny3w', watch:{type:'youtube', id:'Way9Dexny3w', label:'Трейлер'}, trending:98, featured:true },
    { id:'oppenheimer', kp:'4664634', title:'Оппенгеймер', year:2023, type:'movie', genres:['Драма','История','Триллер'], rating:8.6, age:'16+', duration:'3ч 0м', country:'США, Великобритания', desc:'История жизни американского физика Роберта Оппенгеймера, который руководил разработкой первой атомной бомбы во время Второй мировой войны.', poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', trailer:'uYPbbksJxIg', watch:{type:'youtube', id:'uYPbbksJxIg', label:'Трейлер'}, trending:92 },
    { id:'interstellar', kp:'258687', title:'Интерстеллар', year:2014, type:'movie', genres:['Фантастика','Драма','Приключения'], rating:8.7, age:'12+', duration:'2ч 49м', country:'США, Великобритания', desc:'Когда засуха приводит человечество к продовольственному кризису, команда исследователей отправляется через червоточину в поисках планеты, пригодной для жизни.', poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', trailer:'zSWdZVtXT7E', watch:{type:'youtube', id:'zSWdZVtXT7E', label:'Трейлер'}, trending:95, featured:true },
    { id:'darkknight', kp:'111543', title:'Тёмный рыцарь', year:2008, type:'movie', genres:['Боевик','Криминал','Драма'], rating:9.0, age:'16+', duration:'2ч 32м', country:'США, Великобритания', desc:'Бэтмен поднимает ставки в войне с преступностью. С помощью лейтенанта Джима Гордона и прокурора Харви Дента он намерен очистить улицы Готэма, но появляется Джокер.', poster:'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg', trailer:'EXeTwQWrcwY', watch:{type:'youtube', id:'EXeTwQWrcwY', label:'Трейлер'}, trending:90 },
    { id:'inception', kp:'447301', title:'Начало', year:2010, type:'movie', genres:['Фантастика','Боевик','Триллер'], rating:8.8, age:'12+', duration:'2ч 28м', country:'США, Великобритания', desc:'Кобб — талантливый вор, лучший из лучших в опасном искусстве извлечения: он крадёт ценные секреты из глубин подсознания во время сна.', poster:'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg', trailer:'YoHD9XEInc0', watch:{type:'youtube', id:'YoHD9XEInc0', label:'Трейлер'}, trending:89 },
    { id:'matrix', kp:'301', title:'Матрица', year:1999, type:'movie', genres:['Фантастика','Боевик'], rating:8.7, age:'16+', duration:'2ч 16м', country:'США', desc:'Хакер Нео узнаёт, что его мир — это симуляция, созданная машинами. Ему предстоит выбрать: остаться в иллюзии или стать тем, кто изменит всё.', poster:'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/icmmSD4vTTDKOq2vvdulafOGw93.jpg', trailer:'vKQi3bBA1y8', watch:{type:'youtube', id:'vKQi3bBA1y8', label:'Трейлер'}, trending:84 },
    { id:'spiderman2', kp:'1219177', title:'Человек-паук: Паутина вселенных', year:2023, type:'movie', genres:['Мультфильм','Фантастика','Боевик'], rating:8.6, age:'6+', duration:'2ч 20м', country:'США', desc:'Майлз Моралес отправляется в приключение по мультивселенной, где встречает команду Паучков, защищающих само существование реальностей.', poster:'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg', trailer:'cqGjhVJWtEg', watch:{type:'youtube', id:'cqGjhVJWtEg', label:'Трейлер'}, trending:93, featured:true },
    { id:'fightclub', kp:'361', title:'Бойцовский клуб', year:1999, type:'movie', genres:['Драма','Триллер'], rating:8.8, age:'18+', duration:'2ч 19м', country:'США, Германия', desc:'Страдающий бессонницей офисный работник и загадочный мыловар Тайлер Дёрден создают подпольный бойцовский клуб, который выходит из-под контроля.', poster:'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/hZkgoQYus5vegHoetLkCJzb17zJ.jpg', trailer:'SUXWAEX2jlg', watch:{type:'youtube', id:'SUXWAEX2jlg', label:'Трейлер'}, trending:82 },
    { id:'joker', kp:'1048334', title:'Джокер', year:2019, type:'movie', genres:['Драма','Криминал','Триллер'], rating:8.4, age:'18+', duration:'2ч 2м', country:'США, Канада', desc:'История Артура Флека, неудачливого комика с психическим расстройством, который постепенно превращается в символ хаоса в Готэме.', poster:'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg', trailer:'zAGVQLHvwOY', watch:{type:'youtube', id:'zAGVQLHvwOY', label:'Трейлер'}, trending:80 },
    { id:'parasite', kp:'1043758', title:'Паразиты', year:2019, type:'movie', genres:['Драма','Триллер','Комедия'], rating:8.5, age:'18+', duration:'2ч 12м', country:'Южная Корея', desc:'Бедная семья постепенно внедряется в жизнь богатого дома, но хитрый план приводит к непредсказуемым последствиям.', poster:'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg', trailer:'5xH0HfJHsaY', watch:{type:'youtube', id:'5xH0HfJHsaY', label:'Трейлер'}, trending:78 },
    { id:'madmax', kp:'453406', title:'Безумный Макс: Дорога ярости', year:2015, type:'movie', genres:['Боевик','Фантастика','Приключения'], rating:8.1, age:'16+', duration:'2ч 0м', country:'Австралия, США', desc:'В постапокалиптической пустоши Макс присоединяется к Фуриосе, которая бежит от тирана Несмертного Джо через пустыню.', poster:'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/tbhdm8UJAb4ViCTsulYFL3lxMCd.jpg', trailer:'hEJnMQG9ev8', watch:{type:'youtube', id:'hEJnMQG9ev8', label:'Трейлер'}, trending:76 },
    { id:'avatar2', kp:'505898', title:'Аватар: Путь воды', year:2022, type:'movie', genres:['Фантастика','Приключения','Боевик'], rating:7.8, age:'12+', duration:'3ч 12м', country:'США', desc:'Джейк Салли живёт с новой семьёй на Пандоре. Когда старая угроза возвращается, ему приходится защищать близких и свой дом.', poster:'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg', trailer:'d9MyW72ELq0', watch:{type:'youtube', id:'d9MyW72ELq0', label:'Трейлер'}, trending:87, featured:true },
    { id:'barbie', kp:'478052', title:'Барби', year:2023, type:'movie', genres:['Комедия','Приключения','Фэнтези'], rating:7.0, age:'12+', duration:'1ч 54м', country:'США, Великобритания', desc:'Барби живёт в идеальном мире Барбиленда, пока однажды не начинает задаваться вопросами о смысле жизни и отправляется в реальный мир.', poster:'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/ctMserH8g2SeOAnCw5gFjdQF8mo.jpg', trailer:'pBk4NYhWNMM', watch:{type:'youtube', id:'pBk4NYhWNMM', label:'Трейлер'}, trending:74 },
    { id:'johnwick4', kp:'1267348', title:'Джон Уик 4', year:2023, type:'movie', genres:['Боевик','Триллер','Криминал'], rating:7.9, age:'18+', duration:'2ч 49м', country:'США', desc:'Джон Уик находит путь к победе над Правлением Кланов, но ему предстоит сразиться с новым врагом и старыми союзниками по всему миру.', poster:'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg', trailer:'qEVUtrk8_B4', watch:{type:'youtube', id:'qEVUtrk8_B4', label:'Трейлер'}, trending:83 },
    { id:'guardians3', kp:'1044280', title:'Стражи Галактики. Часть 3', year:2023, type:'movie', genres:['Фантастика','Боевик','Комедия'], rating:8.0, age:'12+', duration:'2ч 30м', country:'США', desc:'Стражи обустраиваются на Забвении, но прошлое Ракеты возвращается, и Питеру Квиллу с командой предстоит опасная миссия ради друга.', poster:'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg', trailer:'u3V5KDHRQvk', watch:{type:'youtube', id:'u3V5KDHRQvk', label:'Трейлер'}, trending:79 },
    { id:'topgun', kp:'572032', title:'Топ Ган: Мэверик', year:2022, type:'movie', genres:['Боевик','Драма'], rating:8.2, age:'12+', duration:'2ч 11м', country:'США', desc:'Пит Митчелл возвращается в школу TOP GUN, чтобы подготовить элитных пилотов для особой миссии, которая потребует от всех предельной отдачи.', poster:'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg', trailer:'giXco2jaZ_4', watch:{type:'youtube', id:'giXco2jaZ_4', label:'Трейлер'}, trending:81 },
    { id:'shrek', kp:'430', title:'Шрек', year:2001, type:'cartoon', genres:['Мультфильм','Комедия','Фэнтези'], rating:8.0, age:'6+', duration:'1ч 30м', country:'США', desc:'Огр Шрек отправляется спасать принцессу Фиону, чтобы вернуть спокойствие в своё болото. Но путешествие меняет его жизнь навсегда.', poster:'https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/40Wtp7kMG6mZ4d5T1jfrd8qrvD4.jpg', trailer:'CwXOrWvPBPk', watch:{type:'youtube', id:'CwXOrWvPBPk', label:'Трейлер'}, trending:70 },
    { id:'coco', kp:'679486', title:'Тайна Коко', year:2017, type:'cartoon', genres:['Мультфильм','Приключения','Семейный'], rating:8.4, age:'6+', duration:'1ч 45м', country:'США', desc:'Мальчик Мигель мечтает стать музыкантом и попадает в красочный Мир мёртвых, где раскрывает тайну своей семьи.', poster:'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/askg3SMvhqEl4OL52YuvdtY40Yb.jpg', trailer:'Rvr68u6k5sI', watch:{type:'youtube', id:'Rvr68u6k5sI', label:'Трейлер'}, trending:72 },
    { id:'insideout2', kp:'1205867', title:'Головоломка 2', year:2024, type:'cartoon', genres:['Мультфильм','Комедия','Семейный'], rating:7.8, age:'6+', duration:'1ч 36м', country:'США', desc:'Райли становится подростком, и в её эмоциональном штабе появляются новые чувства — Тревожность, Зависть, Скука и Смущение.', poster:'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/xg27NrXi7VXCGUr7MG75UqLl6Vg.jpg', trailer:'LEjhY15eCx0', watch:{type:'youtube', id:'LEjhY15eCx0', label:'Трейлер'}, trending:91, featured:true },
    { id:'spiderverse1', kp:'920265', title:'Человек-паук: Через вселенные', year:2018, type:'cartoon', genres:['Мультфильм','Фантастика','Боевик'], rating:8.4, age:'6+', duration:'1ч 57м', country:'США', desc:'Подросток Майлз Моралес неожиданно получает паучьи способности и встречает других Людей-пауков из параллельных миров.', poster:'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/8mnXR9rey5uQ08rZAvzojKWbDQS.jpg', trailer:'g4Hbz2jLxvQ', watch:{type:'youtube', id:'g4Hbz2jLxvQ', label:'Трейлер'}, trending:85 },
    { id:'toystory', kp:'482', title:'История игрушек', year:1995, type:'cartoon', genres:['Мультфильм','Комедия','Приключения'], rating:8.3, age:'0+', duration:'1ч 21м', country:'США', desc:'Игрушки оживают, когда людей нет рядом. Ковбой Вуди ревнует своего хозяина к новому космическому рейнджеру Баззу Лайтеру.', poster:'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/3Rfvhy1Nl6sSGJwyjbQoMjNrGG6.jpg', trailer:'v-PjgYDrg70', watch:{type:'youtube', id:'v-PjgYDrg70', label:'Трейлер'}, trending:66 },
    { id:'yourname', kp:'958722', title:'Твоё имя', year:2016, type:'anime', genres:['Аниме','Драма','Фэнтези'], rating:8.6, age:'12+', duration:'1ч 46м', country:'Япония', desc:'Парень из Токио и девушка из провинциального городка начинают таинственным образом меняться телами, даже не зная друг друга.', poster:'https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/dIWwZW7dJJtqC6CgWzYkNVKIUm8.jpg', trailer:'NooIc3dMncc', watch:{type:'youtube', id:'NooIc3dMncc', label:'Трейлер'}, trending:88, featured:true },
    { id:'spiritedaway', kp:'370', title:'Унесённые призраками', year:2001, type:'anime', genres:['Аниме','Фэнтези','Приключения'], rating:8.5, age:'6+', duration:'2ч 5м', country:'Япония', desc:'Девочка Тихиро попадает в волшебный мир духов и должна найти способ спасти своих родителей и вернуться домой.', poster:'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/mSDsSDwaP3E7dEfUPWy4J0djt4O.jpg', trailer:'ByXuk9QqQkk', watch:{type:'youtube', id:'ByXuk9QqQkk', label:'Трейлер'}, trending:86 },
    { id:'demonslayer', kp:'1347949', title:'Истребитель демонов: Поезд «Бесконечный»', year:2020, type:'anime', genres:['Аниме','Боевик','Фэнтези'], rating:8.2, age:'16+', duration:'1ч 57м', country:'Япония', desc:'Тандзиро и его друзья присоединяются к пламенному столпу Рэнгоку, чтобы расследовать исчезновения людей в поезде «Бесконечный».', poster:'https://image.tmdb.org/t/p/w500/h8Rb9gBr48ODIwYUttZNYeMWeUU.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/xPpXYnCWfjkt3zzE0dpCNME1pXF.jpg', trailer:'bFwdl2PDAFM', watch:{type:'youtube', id:'bFwdl2PDAFM', label:'Трейлер'}, trending:84 },
    { id:'onepiecefilm', kp:'1146959', title:'Ван-Пис: Красный', year:2022, type:'anime', genres:['Аниме','Боевик','Приключения'], rating:7.4, age:'12+', duration:'1ч 55м', country:'Япония', desc:'Луффи и команда Соломенной шляпы отправляются на концерт всемирно известной певицы Уты, чья история связана с Шанксом.', poster:'https://image.tmdb.org/t/p/w500/m80kPdrmmtEh9wlLroCp0bwUGH0.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/54PmeEzQMvpojpJBku61ZGQnWUX.jpg', trailer:'89JWRYEIG-s', watch:{type:'youtube', id:'89JWRYEIG-s', label:'Трейлер'}, trending:69 },
    { id:'breakingbad', kp:'404900', title:'Во все тяжкие', year:2008, type:'series', genres:['Драма','Криминал','Триллер'], rating:9.5, age:'18+', duration:'5 сезонов', country:'США', desc:'Учитель химии Уолтер Уайт узнаёт о смертельном диагнозе и решает заняться производством наркотиков, чтобы обеспечить семью.', poster:'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg', trailer:'HhesaQXLuRY', watch:{type:'youtube', id:'HhesaQXLuRY', label:'Трейлер'}, trending:96, featured:true },
    { id:'got', kp:'464963', title:'Игра престолов', year:2011, type:'series', genres:['Фэнтези','Драма','Приключения'], rating:9.2, age:'18+', duration:'8 сезонов', country:'США, Великобритания', desc:'Знатные семьи Вестероса борются за Железный трон, пока древняя угроза пробуждается на Севере.', poster:'https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/gmECX1DvFgdUPjtio2zaL8BPYPu.jpg', trailer:'KPLWWIOCOOQ', watch:{type:'youtube', id:'KPLWWIOCOOQ', label:'Трейлер'}, trending:88 },
    { id:'stranger', kp:'915196', title:'Очень странные дела', year:2016, type:'series', genres:['Фантастика','Драма','Ужасы'], rating:8.7, age:'16+', duration:'4 сезона', country:'США', desc:'В маленьком городке пропадает мальчик, а его друзья сталкиваются с таинственной девочкой и сверхъестественными силами.', poster:'https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg', trailer:'b9EkMc79ZSU', watch:{type:'youtube', id:'b9EkMc79ZSU', label:'Трейлер'}, trending:90 },
    { id:'thelastofus', kp:'1266603', title:'Одни из нас', year:2023, type:'series', genres:['Драма','Фантастика','Приключения'], rating:8.8, age:'18+', duration:'1 сезон', country:'США', desc:'Контрабандист Джоэл ведёт подростка Элли через постапокалиптическую Америку, где человечество уничтожено грибковой инфекцией.', poster:'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg', trailer:'uLtkt8BonwM', watch:{type:'youtube', id:'uLtkt8BonwM', label:'Трейлер'}, trending:94, featured:true },
    { id:'witcher', kp:'1115373', title:'Ведьмак', year:2019, type:'series', genres:['Фэнтези','Боевик','Драма'], rating:8.0, age:'18+', duration:'3 сезона', country:'США, Польша', desc:'Геральт из Ривии, мутант-охотник на монстров, пытается найти своё место в мире, где люди часто опаснее чудовищ.', poster:'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/foGkPxpw9h8zln81j63mix5B7m8.jpg', trailer:'ndl1W4ltcmg', watch:{type:'youtube', id:'ndl1W4ltcmg', label:'Трейлер'}, trending:79 },
    { id:'wednesday', kp:'1110185', title:'Уэнсдэй', year:2022, type:'series', genres:['Комедия','Фэнтези','Детектив'], rating:8.1, age:'12+', duration:'1 сезон', country:'США', desc:'Уэнсдэй Аддамс поступает в академию Невермор, где пытается раскрыть серию убийств и разобраться в тайне своих родителей.', poster:'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg', trailer:'Di310WS8zLk', watch:{type:'youtube', id:'Di310WS8zLk', label:'Трейлер'}, trending:85 },
    { id:'sherlock', kp:'502838', title:'Шерлок', year:2010, type:'series', genres:['Детектив','Драма','Криминал'], rating:9.1, age:'16+', duration:'4 сезона', country:'Великобритания', desc:'Современная адаптация историй о Шерлоке Холмсе. Гениальный детектив и его друг доктор Ватсон раскрывают запутанные преступления в Лондоне.', poster:'https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/f9zGxLHGyQB10cMDZNY5ZcGKhZi.jpg', trailer:'xK7S9mrFWL4', watch:{type:'youtube', id:'xK7S9mrFWL4', label:'Трейлер'}, trending:86 },
    { id:'mandalorian', kp:'1118138', title:'Мандалорец', year:2019, type:'series', genres:['Фантастика','Боевик','Приключения'], rating:8.5, age:'12+', duration:'3 сезона', country:'США', desc:'Одинокий охотник за головами путешествует по окраинам галактики, защищая малыша Грогу и сталкиваясь с остатками Империи.', poster:'https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/9ijMGlJKqcslswWUzTEwScm82Gs.jpg', trailer:'aOC8E8z_ifw', watch:{type:'youtube', id:'aOC8E8z_ifw', label:'Трейлер'}, trending:77 },
    { id:'office', kp:'253245', title:'Офис', year:2005, type:'series', genres:['Комедия'], rating:8.9, age:'16+', duration:'9 сезонов', country:'США', desc:'Будни сотрудников бумажной компании в Скрантоне, снятые в формате псевдодокументального сериала. Неловко, смешно и очень по-жизненному.', poster:'https://image.tmdb.org/t/p/w500/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/vNpuAxGTl9HsUbHqam3E9CzqCvX.jpg', trailer:'LHOtME2DL4g', watch:{type:'youtube', id:'LHOtME2DL4g', label:'Трейлер'}, trending:75 },
    { id:'peaky', kp:'716587', title:'Острые козырьки', year:2013, type:'series', genres:['Драма','Криминал'], rating:8.8, age:'18+', duration:'6 сезонов', country:'Великобритания', desc:'Семья Шелби строит криминальную империю в Бирмингеме после Первой мировой войны под руководством амбициозного Томаса Шелби.', poster:'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/wiE9doxiLwq3WCGamDIOb2PqBqc.jpg', trailer:'oVzVdvGIC7U', watch:{type:'youtube', id:'oVzVdvGIC7U', label:'Трейлер'}, trending:83 },
    { id:'arcane', kp:'1235270', title:'Аркейн', year:2021, type:'series', genres:['Мультфильм','Фантастика','Драма','Боевик'], rating:9.0, age:'16+', duration:'2 сезона', country:'США, Франция', desc:'История сестёр Вай и Джинкс на фоне конфликта между утопическим Пилтовером и угнетённым Зауном. Стильная анимация и мощная драма.', poster:'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg', trailer:'fXmAurh012s', watch:{type:'youtube', id:'fXmAurh012s', label:'Трейлер'}, trending:92, featured:true },
    { id:'naruto', kp:'283290', title:'Наруто: Ураганные хроники', year:2007, type:'anime', genres:['Аниме','Боевик','Приключения'], rating:8.7, age:'16+', duration:'500 серий', country:'Япония', desc:'Наруто Узумаки возвращается после тренировок и вместе с друзьями продолжает путь ниндзя, сталкиваясь с новыми угрозами и тайнами.', poster:'https://image.tmdb.org/t/p/w500/kV27j3Nz4d5z8u6mN3EJw9RiLg2.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/xppeysfvDKVx775MFuH8Z9BlpMk.jpg', trailer:'-G9BqkgZXRA', watch:{type:'youtube', id:'-G9BqkgZXRA', label:'Трейлер'}, trending:73 },
    { id:'aot', kp:'749374', title:'Атака титанов', year:2013, type:'anime', genres:['Аниме','Боевик','Драма','Фэнтези'], rating:9.0, age:'18+', duration:'4 сезона', country:'Япония', desc:'Человечество живёт за огромными стенами, спасаясь от титанов. Эрен Йегер клянётся уничтожить всех титанов после трагедии.', poster:'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/6UH52Fmau8RPsMAbQbjwN3wJSCj.jpg', trailer:'MGRm4IzK1SQ', watch:{type:'youtube', id:'MGRm4IzK1SQ', label:'Трейлер'}, trending:91 },
    { id:'onepunch', kp:'942544', title:'Ванпанчмен', year:2015, type:'anime', genres:['Аниме','Боевик','Комедия'], rating:8.6, age:'16+', duration:'2 сезона', country:'Япония', desc:'Сайтама — герой, который побеждает любого противника с одного удара. Его главная проблема — скука от отсутствия достойных врагов.', poster:'https://image.tmdb.org/t/p/w500/iE3s0lG5QVdEHOEZnoAxjmMtvne.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/s0w8JbuNNxL1YgaHeDWih12C3jG.jpg', trailer:'Poo5lqoWSGw', watch:{type:'youtube', id:'Poo5lqoWSGw', label:'Трейлер'}, trending:75 },
    { id:'souleater', kp:'326', title:'Побег из Шоушенка', year:1994, type:'movie', genres:['Драма'], rating:9.3, age:'16+', duration:'2ч 22м', country:'США', desc:'Банкир Энди Дюфрейн, обвинённый в убийстве, попадает в тюрьму Шоушенк, где находит друга и надежду, способную пережить любые стены.', poster:'https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/zfbjgQE1uSd9wiPTX4VzsLi0rGG.jpg', trailer:'6hB3S9bIaco', watch:{type:'youtube', id:'6hB3S9bIaco', label:'Трейлер'}, trending:97 },
    { id:'godfather', kp:'325', title:'Крёстный отец', year:1972, type:'movie', genres:['Драма','Криминал'], rating:9.2, age:'16+', duration:'2ч 55м', country:'США', desc:'Сага о семье Корлеоне, одной из самых могущественных мафиозных семей Нью-Йорка, и о превращении Майкла Корлеоне в нового дона.', poster:'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/tmU7GeKVybMWFButWEGl2M4GeiP.jpg', trailer:'UaVTIH8mujA', watch:{type:'youtube', id:'UaVTIH8mujA', label:'Трейлер'}, trending:89 },
    { id:'gladiator', kp:'474', title:'Гладиатор', year:2000, type:'movie', genres:['Боевик','Драма','Приключения'], rating:8.5, age:'16+', duration:'2ч 35м', country:'США, Великобритания', desc:'Римский полководец Максимус, преданный императором Коммодом, становится гладиатором и стремится отомстить за свою семью и честь.', poster:'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/Ar7QuJ7sJEiC0oP3I8fKBKIQD9u.jpg', trailer:'P5ieIbInFpg', watch:{type:'youtube', id:'P5ieIbInFpg', label:'Трейлер'}, trending:74 },
    { id:'pulpfiction', kp:'342', title:'Криминальное чтиво', year:1994, type:'movie', genres:['Криминал','Драма','Комедия'], rating:8.9, age:'18+', duration:'2ч 34м', country:'США', desc:'Несколько историй о бандитах, боксёре и грабителях переплетаются в Лос-Анджелесе в культовом фильме Квентина Тарантино.', poster:'https://image.tmdb.org/t/p/w500/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg', trailer:'s7EdQ4FqbhY', watch:{type:'youtube', id:'s7EdQ4FqbhY', label:'Трейлер'}, trending:77 },
    { id:'lotr1', kp:'328', title:'Властелин колец: Братство кольца', year:2001, type:'movie', genres:['Фэнтези','Приключения','Боевик'], rating:8.8, age:'12+', duration:'2ч 58м', country:'США, Новая Зеландия', desc:'Фродо Бэггинс отправляется в опасный путь, чтобы уничтожить Кольцо Всевластья и спасти Средиземье от тьмы.', poster:'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/pIUvQ9Ed35wlWhY2oU6OmwEsmzG.jpg', trailer:'V75dMMIW2B4', watch:{type:'youtube', id:'V75dMMIW2B4', label:'Трейлер'}, trending:82 },
    { id:'homealone', kp:'8124', title:'Один дома', year:1990, type:'movie', genres:['Комедия','Семейный'], rating:8.3, age:'0+', duration:'1ч 43м', country:'США', desc:'Мальчик Кевин случайно остаётся один дома на Рождество и защищает дом от двух незадачливых грабителей.', poster:'https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/6X2oYH5clo8b7K2zL9lZcGv9C4e.jpg', trailer:'jEDaVHmw7r4', watch:{type:'youtube', id:'jEDaVHmw7r4', label:'Трейлер'}, trending:68 },
    { id:'chihirodub', kp:'49684', title:'Ходячий замок', year:2004, type:'anime', genres:['Аниме','Фэнтези','Приключения'], rating:8.2, age:'6+', duration:'1ч 59м', country:'Япония', desc:'Софи, превращённая ведьмой в старушку, встречает загадочного волшебника Хаула и оказывается в его волшебном ходячем замке.', poster:'https://image.tmdb.org/t/p/w500/6pZgH10jhpToPcf0uvyTCPFhWpI.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/hziiv14OpD73u9gAak4XDDfBKa2.jpg', trailer:'iwROgK94zcM', watch:{type:'youtube', id:'iwROgK94zcM', label:'Трейлер'}, trending:76 },
    { id:'jujutsu', kp:'1390382', title:'Магическая битва', year:2020, type:'anime', genres:['Аниме','Боевик','Фэнтези'], rating:8.6, age:'18+', duration:'2 сезона', country:'Япония', desc:'Юдзи Итадори вступает в мир проклятий и магов, чтобы спасти людей и найти собственный путь.', poster:'https://image.tmdb.org/t/p/w500/fHpKWq9ayzSk8nSwqRuaAUemRKh.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/8DLpbLeUylcUnE4S3s4gV5V2Bkg.jpg', trailer:'pkKu9hLT-t8', watch:{type:'youtube', id:'pkKu9hLT-t8', label:'Трейлер'}, trending:89 },
    { id:'deadpool', kp:'1009017', title:'Дэдпул и Росомаха', year:2024, type:'movie', genres:['Боевик','Комедия','Фантастика'], rating:7.7, age:'18+', duration:'2ч 8м', country:'США', desc:'Дэдпул втягивает Росомаху в безумное приключение по мультивселенной, чтобы спасти свой мир и устроить максимум хаоса.', poster:'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg', trailer:'73_1biulkYk', watch:{type:'youtube', id:'73_1biulkYk', label:'Трейлер'}, trending:94, featured:true },
    { id:'kungfupanda4', kp:'5102405', title:'Кунг-фу Панда 4', year:2024, type:'cartoon', genres:['Мультфильм','Комедия','Боевик'], rating:7.1, age:'6+', duration:'1ч 34м', country:'США', desc:'По должен найти нового Воина Дракона, но сначала ему предстоит остановить могущественную колдунью-хамелеона.', poster:'https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg', trailer:'_inKs4eeHiI', watch:{type:'youtube', id:'_inKs4eeHiI', label:'Трейлер'}, trending:71 },
    { id:'lionking', kp:'2360', title:'Король Лев', year:1994, type:'cartoon', genres:['Мультфильм','Драма','Приключения'], rating:8.5, age:'0+', duration:'1ч 28м', country:'США', desc:'Львенок Симба должен пройти путь взросления и вернуть себе законное место короля Земель Прайда.', poster:'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/1TuYK0nbjfq7XiFfORn0t0Rjk4e.jpg', trailer:'4sj1MT05lAA', watch:{type:'youtube', id:'4sj1MT05lAA', label:'Трейлер'}, trending:72 },
    { id:'squidgame', kp:'1301710', title:'Игра в кальмара', year:2021, type:'series', genres:['Триллер','Драма'], rating:8.0, age:'18+', duration:'1 сезон', country:'Южная Корея', desc:'Люди с огромными долгами принимают участие в смертельно опасных детских играх ради гигантского денежного приза.', poster:'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/2meX1nMdScFOoV4370rqHWKmXhY.jpg', trailer:'oqxAJKy0ii4', watch:{type:'youtube', id:'oqxAJKy0ii4', label:'Трейлер'}, trending:87 },
    { id:'houseofdragon', kp:'79848', title:'Дом Дракона', year:2022, type:'series', genres:['Фэнтези','Драма','Боевик'], rating:8.4, age:'18+', duration:'2 сезона', country:'США', desc:'История дома Таргариенов за 200 лет до событий «Игры престолов» и гражданской войны, известной как Танец драконов.', poster:'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg', trailer:'DotnJ7tTA34', watch:{type:'youtube', id:'DotnJ7tTA34', label:'Трейлер'}, trending:84 },
    { id:'fallout', kp:'1326337', title:'Фоллаут', year:2024, type:'series', genres:['Фантастика','Приключения','Драма'], rating:8.4, age:'18+', duration:'1 сезон', country:'США', desc:'Выжившие после ядерной катастрофы сталкиваются в жестоком и странном мире пустоши, где прошлое США превратилось в опасный миф.', poster:'https://image.tmdb.org/t/p/w500/AnsSKR9LuK0T9bAOcPVA3PUvyWj.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/cHNqobjzfLj88lpIYqkZpecwQEC.jpg', trailer:'V-mugKDQDlg', watch:{type:'youtube', id:'V-mugKDQDlg', label:'Трейлер'}, trending:86 },
    { id:'fastfuriousx', kp:'964318', title:'Форсаж 10', year:2023, type:'movie', genres:['Боевик','Криминал'], rating:6.9, age:'12+', duration:'2ч 21м', country:'США', desc:'Доминик Торетто и его семья сталкиваются с самым опасным врагом, который хочет отомстить за прошлое и разрушить всё, что дорого Дому.', poster:'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/4XM8DUTQb3lhLemJC51Jx4a2EuA.jpg', trailer:'32RAq6JzY-w', watch:{type:'youtube', id:'32RAq6JzY-w', label:'Трейлер'}, trending:67 },
    { id:'conjuring', kp:'468994', title:'Заклятие', year:2013, type:'movie', genres:['Ужасы','Триллер'], rating:7.8, age:'18+', duration:'1ч 52м', country:'США', desc:'Исследователи паранормального Эд и Лоррейн Уоррены помогают семье, которую терроризирует тёмная сущность в загородном доме.', poster:'https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/7JqMDDYdbsX9wC1x8kJk7Wv6nIh.jpg', trailer:'k10ETZ41q5o', watch:{type:'youtube', id:'k10ETZ41q5o', label:'Трейлер'}, trending:65 },
    { id:'tedlasso', kp:'1309707', title:'Тед Лассо', year:2020, type:'series', genres:['Комедия','Драма'], rating:8.8, age:'16+', duration:'3 сезона', country:'США, Великобритания', desc:'Американский футбольный тренер возглавляет английский футбольный клуб. Он почти ничего не знает о соккере, зато верит в людей.', poster:'https://image.tmdb.org/t/p/w500/5fhZdwP1DVJ0FyVH6vrFdHwpXIn.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/8P3zqW1gX9bq1Qp6JZ2x5s6H0vN.jpg', trailer:'3u7EIiohs6U', watch:{type:'youtube', id:'3u7EIiohs6U', label:'Трейлер'}, trending:71 },
    { id:'blackmirror', kp:'655800', title:'Чёрное зеркало', year:2011, type:'series', genres:['Фантастика','Драма','Триллер'], rating:8.7, age:'18+', duration:'6 сезонов', country:'Великобритания', desc:'Антология историй о тёмной стороне технологий и того, как они меняют людей, общество и будущее.', poster:'https://image.tmdb.org/t/p/w500/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg', backdrop:'https://image.tmdb.org/t/p/w1280/6n5Jv6hR7N3jQ3p3dB8wO5p3m0X.jpg', trailer:'jDiYGjp5iFg', watch:{type:'youtube', id:'jDiYGjp5iFg', label:'Трейлер'}, trending:73 }
  ];

  // Normalize poster/backdrop in case some TMDB paths are old; keep as-is (they are common paths).
  // ---------- STATE ----------
  const state = {
    route: 'home',
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    featured: [],
    catalog: {
      type: 'all',
      genre: 'all',
      sort: 'trending',
      query: '',
      shown: 24
    },
    topType: 'all'
  };

  const FAV_KEY = 'bossser_favs';
  const HISTORY_KEY = 'bossser_history';

  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch { return []; }
  }
  function saveFavs(list) { localStorage.setItem(FAV_KEY, JSON.stringify(list)); }
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; }
  }
  function saveHistory(list) { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 24))); }

  function getById(id) { return MOVIES.find(m => m.id === id); }
  function isFav(id) { return loadFavs().includes(id); }
  function toggleFav(id) {
    const favs = loadFavs();
    const idx = favs.indexOf(id);
    if (idx >= 0) favs.splice(idx, 1); else favs.unshift(id);
    saveFavs(favs);
    syncFavBadges();
    return favs.includes(id);
  }
  function pushHistory(id) {
    const list = loadHistory().filter(x => x !== id);
    list.unshift(id);
    saveHistory(list);
  }

  // ---------- UTIL ----------
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const esc = (str='') => String(str).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function posterUrl(m) {
    // Prefer KP poster when available (same source family as reference; more reliable in RU).
    if (m && m.kp) return `https://st.kp.yandex.net/images/film_big/${m.kp}.jpg`;
    return (m && m.poster) || '';
  }
  function posterUrlFallback(m) {
    if (!m) return '';
    if (m.kp && m.poster) return m.poster; // TMDB fallback
    if (m && m.poster) return m.poster.replace('/w500/', '/w342/').replace('/original/', '/w500/');
    return '';
  }
  function backdropUrl(m) {
    if (m && m.backdrop) return m.backdrop;
    if (m && m.kp) return `https://st.kp.yandex.net/images/film_big/${m.kp}.jpg`;
    return (m && m.poster) || '';
  }
  function typeLabel(t) {
    return ({movie:'Фильм', series:'Сериал', cartoon:'Мультфильм', anime:'Аниме'})[t] || 'Тайтл';
  }
  function plural(n, one, few, many) {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }
  function formatCount(n) { return `${n} ${plural(n,'тайтл','тайтла','тайтлов')}`; }
  function ratingColor(r) {
    if (r >= 7.5) return 'good';
    if (r >= 6.0) return 'mid';
    return 'low';
  }

  function showToast(msg) {
    const wrap = $('#toast-wrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }
  // ---------- RENDER: CARD ----------
  function cardHTML(m, opts = {}) {
    const { showType=true, progress=null, topIndex=null } = opts;
    const liked = isFav(m.id);
    const ratingClass = ratingColor(m.rating);
    const poster = posterUrl(m);

    if (topIndex !== null) {
      return `
        <article class="card card-top10" data-id="${esc(m.id)}" tabindex="0" aria-label="${esc(m.title)}">
          <div class="top10-num">${topIndex}</div>
          <div class="card-poster">
            <img src="${esc(poster)}" data-fallback-src="${esc(posterUrlFallback(m))}" alt="${esc(m.title)}" loading="lazy" referrerpolicy="no-referrer">
            <div class="card-grad"></div>
            <button class="card-fav ${liked?'liked':''}" data-fav-id="${esc(m.id)}" aria-label="В мой список">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 6.6 5.5 5.5 0 0 1 21.3 12c-2.3 4.6-9.3 9-9.3 9Z"/></svg>
            </button>
            <div class="card-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5Z"/></svg>
            </div>
          </div>
        </article>`;
    }

    return `
      <article class="card" data-id="${esc(m.id)}" tabindex="0" aria-label="${esc(m.title)}">
        <div class="card-poster">
          <img src="${esc(poster)}" data-fallback-src="${esc(posterUrlFallback(m))}" alt="${esc(m.title)}" loading="lazy" referrerpolicy="no-referrer">
          <div class="card-grad"></div>
          <div class="card-badges">
            <span class="card-rating ${ratingClass}">★ ${m.rating.toFixed(1)}</span>
            <span class="card-age">${esc(m.age)}</span>
          </div>
          <button class="card-fav ${liked?'liked':''}" data-fav-id="${esc(m.id)}" aria-label="В мой список" title="В мой список">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 6.6 5.5 5.5 0 0 1 21.3 12c-2.3 4.6-9.3 9-9.3 9Z"/></svg>
          </button>
          <div class="card-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5Z"/></svg>
          </div>
          ${progress !== null ? `<div class="card-progress"><div class="card-progress-bar" style="width:${progress}%"></div></div>` : ''}
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(m.title)}</h3>
          <div class="card-meta">
            <span>${m.year}</span>
            <span class="dot">•</span>
            <span class="card-type">${typeLabel(m.type)}</span>
          </div>
        </div>
      </article>`;
  }

  function mountRow(containerId, items, opts={}) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map((m, i) => cardHTML(m, { ...opts, topIndex: opts.top10 ? i+1 : null })).join('');
  }

  // ---------- HERO ----------
  function initHero() {
    state.featured = MOVIES.filter(m => m.featured).slice(0, 6);
    if (state.featured.length < 5) {
      const extra = MOVIES.filter(m => !m.featured && m.backdrop).slice(0, 5 - state.featured.length);
      state.featured = state.featured.concat(extra);
    }
    renderHeroDots();
    renderHero(0, false);
    startHeroAuto();

    $('#hero-watch').addEventListener('click', () => {
      const m = state.featured[state.heroIndex];
      if (!m) return;
      openModal(m.id);
      setTimeout(() => { const src = getWatchSource(m); if (src) playSource(src, true); }, 120);
    });
    $('#hero-more').addEventListener('click', () => {
      const m = state.featured[state.heroIndex];
      if (m) openModal(m.id);
    });
    $('#hero-fav').addEventListener('click', () => {
      const m = state.featured[state.heroIndex];
      if (!m) return;
      const liked = toggleFav(m.id);
      syncHeroFav();
      refreshCardFavs(m.id, liked);
      showToast(liked ? 'Добавлено в «Моё»' : 'Убрано из «Моё»');
    });
    $('#hero-sound').addEventListener('click', () => {
      state.heroPaused = !state.heroPaused;
      if (state.heroPaused) stopHeroAuto(); else startHeroAuto();
      $('#hero-sound-ico').innerHTML = state.heroPaused
        ? '<path d="M8 5.5v13l11-6.5L8 5.5Z"/>' // play
        : '<path d="M7 6h2.5v12H7zM14.5 6H17v12h-2.5z"/>'; // pause
      $('#hero-sound').setAttribute('aria-label', state.heroPaused ? 'Запустить слайдшоу' : 'Пауза слайдшоу');
      $('#hero-sound').title = state.heroPaused ? 'Запустить слайдшоу' : 'Пауза слайдшоу';
    });
    $('#hero-poster-card').addEventListener('click', () => {
      const m = state.featured[state.heroIndex];
      if (m) openModal(m.id);
    });
  }

  function renderHeroDots() {
    const wrap = $('#hero-dots');
    wrap.innerHTML = state.featured.map((_, i) =>
      `<button class="hero-dot ${i===0?'active':''}" data-hero-dot="${i}" aria-label="Слайд ${i+1}"></button>`
    ).join('');
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-dot]');
      if (!btn) return;
      goHero(+btn.dataset.heroDot);
      restartHeroAuto();
    });
  }

  function renderHero(index, animate=true) {
    const m = state.featured[index];
    if (!m) return;
    state.heroIndex = index;

    const a = $('#hero-bg-a');
    const b = $('#hero-bg-b');
    const useA = !a.classList.contains('active');
    const target = useA ? a : b;
    const prev = useA ? b : a;
    target.style.backgroundImage = `url('${backdropUrl(m)}')`;
    if (animate) {
      target.classList.add('active');
      prev.classList.remove('active');
    } else {
      a.style.backgroundImage = `url('${backdropUrl(m)}')`;
      a.classList.add('active');
      b.classList.remove('active');
    }

    $('#hero-eyebrow-text').textContent = heroLabel(m);
    $('#hero-title').textContent = m.title;
    $('#hero-desc').textContent = m.desc;
    $('#hero-meta').innerHTML = `
      <span class="meta-rating"><span class="meta-star">★</span> ${m.rating.toFixed(1)}</span>
      <span class="meta-muted">${m.year}</span>
      <span class="meta-dot">•</span>
      <span class="meta-muted">${esc(m.duration)}</span>
      <span class="meta-dot">•</span>
      <span class="meta-muted">${esc(m.genres.slice(0,2).join(', '))}</span>
      <span class="meta-badge">${esc(m.age)}</span>
      <span class="meta-badge">${esc(typeLabel(m.type))}</span>
    `;
    $('#hero-poster').src = posterUrl(m);
    $('#hero-poster').alt = m.title;
    $('#hero-poster-badge').textContent = badgeFor(m);
    $('#hero-age').textContent = m.age;

    $$('.hero-dot', $('#hero-dots')).forEach((d, i) => d.classList.toggle('active', i === index));
    syncHeroFav();
  }

  function heroLabel(m) {
    if (m.free) return 'смотреть бесплатно';
    if (m.trending >= 92) return 'хит прямо сейчас';
    if (m.year >= 2024) return 'новинка';
    if (m.rating >= 8.8) return 'легендарный выбор';
    return 'выбор вечера';
  }
  function badgeFor(m) {
    if (m.rating >= 9) return 'TOP';
    if (m.year >= 2024) return 'NEW';
    if (m.trending >= 90) return 'HIT';
    return 'HD';
  }

  function syncHeroFav() {
    const m = state.featured[state.heroIndex];
    if (!m) return;
    const liked = isFav(m.id);
    const btn = $('#hero-fav');
    btn.classList.toggle('liked', liked);
    btn.title = liked ? 'Убрать из моего списка' : 'В мой список';
    btn.setAttribute('aria-label', btn.title);
  }

  function goHero(index) {
    const total = state.featured.length;
    const next = (index + total) % total;
    renderHero(next, true);
  }
  function startHeroAuto() {
    stopHeroAuto();
    if (state.heroPaused) return;
    state.heroTimer = setInterval(() => goHero(state.heroIndex + 1), 6500);
  }
  function stopHeroAuto() { if (state.heroTimer) { clearInterval(state.heroTimer); state.heroTimer = null; } }
  function restartHeroAuto() { if (!state.heroPaused) startHeroAuto(); }
  // ---------- ROUTER ----------
  function parseHash() {
    const h = (location.hash || '#home').replace(/^#/, '');
    const [pathPart, queryPart] = h.split('?');
    const params = new URLSearchParams(queryPart || '');
    return { path: pathPart || 'home', params };
  }

  function navigate(route, params = {}, push=true) {
    state.route = route;
    const qs = new URLSearchParams(params);
    [...qs.keys()].forEach(k => { if (!qs.get(k) || qs.get(k)==='all') qs.delete(k); });
    const hash = '#' + route + (qs.toString() ? '?' + qs.toString() : '');
    if (push) location.hash = hash;
    else history.replaceState(null, '', hash);
    renderRoute(route, qs);
  }

  function renderRoute(route, params) {
    // views
    $$('.view').forEach(v => v.classList.remove('active'));
    const map = { home:'view-home', catalog:'view-catalog', movies:'view-catalog', series:'view-catalog', top:'view-top', my:'view-my' };
    const viewId = map[route] || 'view-home';
    const viewEl = document.getElementById(viewId);
    if (viewEl) viewEl.classList.add('active');

    // nav active
    $$('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.route === route));
    $$('.mobile-nav-btn').forEach(b => {
      const is = b.dataset.route === route || ((route === 'movies' || route === 'series') && b.dataset.route === 'catalog');
      b.classList.toggle('active', is);
    });
    requestAnimationFrame(positionNavPill);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (route === 'home') {
      renderHome();
    } else if (route === 'catalog' || route === 'movies' || route === 'series') {
      applyCatalogParams(route, params);
      renderCatalog();
    } else if (route === 'top') {
      renderTop();
    } else if (route === 'my') {
      renderMy();
    }
    syncFavBadges();
  }

  function applyCatalogParams(route, params) {
    // defaults
    const c = state.catalog;
    c.shown = 24;
    c.query = params.get('q') || '';
    c.genre = params.get('genre') || 'all';
    c.sort = params.get('sort') || 'trending';

    if (route === 'movies') c.type = 'movie';
    else if (route === 'series') c.type = 'series';
    else c.type = params.get('type') || 'all';

    // sync UI
    $('#catalog-search').value = c.query;
    $('#sort-select').value = c.sort;
    syncChips('#filter-type [data-type]', 'type', c.type);
    syncChips('#filter-genre [data-genre]', 'genre', c.genre);
  }

  function syncChips(selector, attr, value) {
    $$(selector).forEach(el => el.classList.toggle('active', el.dataset[attr] === value));
  }

  // ---------- RENDER: HOME ----------
  function renderHome() {
    // hero already rendered
    // continue
    const historyIds = loadHistory();
    const cont = historyIds.map(getById).filter(Boolean).slice(0, 12);
    const contWrap = $('#row-continue-wrap');
    if (cont.length) {
      contWrap.style.display = '';
      mountRow('row-continue', cont, { progress: 30 });
      // give random progress
      $$('#row-continue .card').forEach((el, i) => {
        const bar = el.querySelector('.card-progress-bar');
        if (bar) bar.style.width = (25 + ((i * 17) % 60)) + '%';
      });
    } else {
      contWrap.style.display = 'none';
    }

    mountRow('row-trending', [...MOVIES].sort((a,b)=>b.trending-a.trending).slice(0,14));
    mountRow('row-top10', [...MOVIES].sort((a,b)=>b.rating-a.rating || b.trending-a.trending).slice(0,10), { top10:true });
    mountRow('row-new', [...MOVIES].sort((a,b)=>b.year-a.year || b.trending-a.trending).slice(0,14));
    mountRow('row-movies', MOVIES.filter(m=>m.type==='movie').sort((a,b)=>b.trending-a.trending).slice(0,14));
    mountRow('row-series', MOVIES.filter(m=>m.type==='series').sort((a,b)=>b.trending-a.trending).slice(0,14));
    mountRow('row-animation', MOVIES.filter(m=>m.type==='cartoon' || m.type==='anime').sort((a,b)=>b.trending-a.trending).slice(0,14));
    mountRow('row-scifi', MOVIES.filter(m=>m.genres.includes('Фантастика') || m.genres.includes('Фэнтези')).sort((a,b)=>b.rating-a.rating).slice(0,14));
  }
  // ---------- RENDER: CATALOG ----------
  function getFilteredCatalog() {
    const { type, genre, sort, query } = state.catalog;
    let items = MOVIES.slice();
    if (type && type !== 'all') items = items.filter(m => m.type === type);
    if (genre && genre !== 'all') items = items.filter(m => m.genres.includes(genre));
    if (query) {
      const q = query.toLowerCase().trim();
      items = items.filter(m =>
        m.title.toLowerCase().includes(q) ||
        String(m.year).includes(q) ||
        m.genres.some(g => g.toLowerCase().includes(q)) ||
        typeLabel(m.type).toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'rating': items.sort((a,b)=>b.rating-a.rating || b.trending-a.trending); break;
      case 'new': items.sort((a,b)=>b.year-a.year || b.rating-a.rating); break;
      case 'year-desc': items.sort((a,b)=>b.year-a.year || a.title.localeCompare(b.title,'ru')); break;
      case 'year-asc': items.sort((a,b)=>a.year-b.year || a.title.localeCompare(b.title,'ru')); break;
      case 'name': items.sort((a,b)=>a.title.localeCompare(b.title,'ru')); break;
      default: items.sort((a,b)=>b.trending-a.trending || b.rating-a.rating);
    }
    return items;
  }

  function renderCatalog() {
    // title/sub
    const { type, genre } = state.catalog;
    const titleMap = { movie:'Фильмы', series:'Сериалы', cartoon:'Мультфильмы', anime:'Аниме', all:'Каталог' };
    const title = (genre && genre !== 'all') ? `${genre}: ${titleMap[type] || 'каталог'}` : (titleMap[type] || 'Каталог');
    $('#catalog-title').textContent = title;
    $('#catalog-sub').textContent = pageSubText(type, genre);

    // hero bg from a matching item
    const heroItem = getFilteredCatalog()[0] || MOVIES[0];
    if (heroItem) $('#catalog-hero-bg').style.backgroundImage = `url('${backdropUrl(heroItem)}')`;

    const all = getFilteredCatalog();
    const shown = all.slice(0, state.catalog.shown);
    $('#catalog-grid').innerHTML = shown.map(m => cardHTML(m)).join('');
    $('#catalog-count').textContent = formatCount(all.length);

    const empty = $('#catalog-empty');
    const more = $('#catalog-more');
    empty.style.display = all.length === 0 ? '' : 'none';
    more.style.display = all.length > state.catalog.shown ? '' : 'none';

    syncChips('#filter-type [data-type]', 'type', state.catalog.type);
    syncChips('#filter-genre [data-genre]', 'genre', state.catalog.genre);
    $('#sort-select').value = state.catalog.sort;
    $('#catalog-search').value = state.catalog.query;
  }

  function pageSubText(type, genre) {
    const g = (genre && genre !== 'all') ? ` в жанре «${genre}»` : '';
    if (type === 'movie') return `Лучшие фильмы${g} — от свежих премьер до культовой классики.`;
    if (type === 'series') return `Сериалы${g}, которые затягивают с первой серии.`;
    if (type === 'cartoon') return `Мультфильмы${g} для настроения, семьи и удовольствия.`;
    if (type === 'anime') return `Аниме${g} — от легенд до новинок.`;
    return `Все фильмы, сериалы, мультфильмы и аниме${g} в одном месте.`;
  }

  function updateCatalog(pushHash=false) {
    // update hash for shareable state
    const params = {};
    if (state.catalog.type !== 'all') params.type = state.catalog.type;
    if (state.catalog.genre !== 'all') params.genre = state.catalog.genre;
    if (state.catalog.sort !== 'trending') params.sort = state.catalog.sort;
    if (state.catalog.query) params.q = state.catalog.query;
    const qs = new URLSearchParams(params);
    const base = (state.route === 'movies' || state.route === 'series') ? state.route : 'catalog';
    const hash = '#' + base + (qs.toString() ? '?' + qs.toString() : '');
    history.replaceState(null, '', hash);
    renderCatalog();
  }

  // ---------- RENDER: TOP ----------
  function renderTop() {
    let items = MOVIES.slice();
    if (state.topType !== 'all') items = items.filter(m => m.type === state.topType);
    items.sort((a,b) => b.rating - a.rating || b.trending - a.trending);
    const top = items.slice(0, 30);
    const hero = top[0] || MOVIES[0];
    if (hero) $('#top-hero-bg').style.backgroundImage = `url('${backdropUrl(hero)}')`;

    syncChips('#top-tabs [data-top]', 'top', state.topType);

    $('#top-list').innerHTML = top.map((m, i) => `
      <article class="top-item" data-id="${esc(m.id)}" tabindex="0">
        <div class="top-rank ${i<3 ? 'top-'+(i+1):''}">${i+1}</div>
        <div class="top-poster">
          <img src="${esc(posterUrl(m))}" data-fallback-src="${esc(posterUrlFallback(m))}" alt="${esc(m.title)}" loading="lazy" referrerpolicy="no-referrer">
        </div>
        <div class="top-info">
          <h3 class="top-name">${esc(m.title)}</h3>
          <div class="top-meta">
            <span>${m.year}</span>
            <span class="dot">•</span>
            <span>${esc(typeLabel(m.type))}</span>
            <span class="dot">•</span>
            <span>${esc(m.genres.slice(0,2).join(', '))}</span>
            <span class="dot">•</span>
            <span>${esc(m.age)}</span>
          </div>
          <p class="top-desc">${esc(m.desc)}</p>
        </div>
        <div class="top-rating">
          <div class="top-score"><span class="star">★</span> ${m.rating.toFixed(1)}</div>
          <span class="top-votes">рейтинг БОСССЕР</span>
        </div>
      </article>
    `).join('');
  }

  // ---------- RENDER: MY ----------
  function renderMy() {
    const favs = loadFavs().map(getById).filter(Boolean);
    const hist = loadHistory().map(getById).filter(Boolean);
    const hero = favs[0] || hist[0] || MOVIES[0];
    if (hero) $('#my-hero-bg').style.backgroundImage = `url('${backdropUrl(hero)}')`;

    $('#my-fav-count').textContent = String(favs.length);
    const favGrid = $('#my-fav-grid');
    favGrid.innerHTML = favs.map(m => cardHTML(m)).join('');
    $('#my-fav-empty').style.display = favs.length ? 'none' : '';

    const histGrid = $('#my-history-grid');
    histGrid.innerHTML = hist.map(m => cardHTML(m)).join('');
    $('#my-history-empty').style.display = hist.length ? 'none' : '';
  }

  function syncFavBadges() {
    const n = loadFavs().length;
    const badge = $('#fav-badge');
    if (badge) { badge.textContent = String(n); badge.classList.toggle('show', n > 0); }
    const badgeM = $('#fav-badge-mobile');
    if (badgeM) { badgeM.textContent = String(n); badgeM.classList.toggle('show', n > 0); }
  }

  function refreshCardFavs(id, liked) {
    $$('#' + CSS.escape ? `.card-fav[data-fav-id="${CSS.escape(id)}"]` : `.card-fav[data-fav-id="${id}"]`).forEach(btn => {
      btn.classList.toggle('liked', liked);
    });
    // fallback for ids
    $$('.card-fav').forEach(btn => {
      if (btn.dataset.favId === id) btn.classList.toggle('liked', liked);
    });
    syncHeroFav();
    // modal
    if (currentModalId === id) syncModalFav(id);
  }
  // ---------- MODAL / PLAYER ----------
  let currentModalId = null;
  const SOURCE_KEY = 'bossser_sources';

  function loadSources() {
    try { return JSON.parse(localStorage.getItem(SOURCE_KEY) || '{}'); } catch { return {}; }
  }
  function saveSource(id, src) {
    const all = loadSources();
    if (src) all[id] = src; else delete all[id];
    localStorage.setItem(SOURCE_KEY, JSON.stringify(all));
  }
  function getSavedSource(id) { return loadSources()[id] || null; }

  function detectSource(url) {
    if (!url) return null;
    const u = url.trim();
    const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
    if (yt) return { type:'youtube', id: yt[1], label:'YouTube' };
    if (/\.m3u8(\?|$)/i.test(u)) return { type:'hls', url:u, label:'HLS' };
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(u)) return { type:'mp4', url:u, label:'Видео' };
    // fallback: try as direct video url
    return { type:'mp4', url:u, label:'Видео' };
  }

  function getWatchSource(m) {
    const saved = getSavedSource(m.id);
    if (saved) return { ...saved, label: saved.label || 'Мой источник', isCustom:true };
    if (m.watch && m.watch.type === 'mp4' && m.watch.url) return m.watch;
    if (m.kp) return { type:'embed', url: buildPlayerUrl(m.kp, 0), label:'Плеер', kp: m.kp, playerIndex: 0 };
    if (m.watch) return m.watch;
    if (m.trailer) return { type:'youtube', id:m.trailer, label:'Трейлер' };
    return null;
  }

  const BOSSER_PLAYERS = [
    (kp) => `https://api.kinogram.best/embed/kp/${encodeURIComponent(kp)}?sw=no`,
    (kp) => `https://api.delivembd.ws/embed/kp/${encodeURIComponent(kp)}?sw=no`,
    (kp) => `https://api.linktodo.ws/embed/kp/${encodeURIComponent(kp)}?sw=no`,
  ];
  function buildPlayerUrl(kp, index) {
    const i = Math.max(0, Math.min(index, BOSSER_PLAYERS.length - 1));
    return BOSSER_PLAYERS[i](kp);
  }

  // Same approach as PopcornCue reference: fetch real sources, filter blocked.
  const BLOCKED_PLAYERS = new Set(['alloha','turbo','veoveo','hdvb','flixcdn']);
  const PLAYER_NAME_MAP = { collaps:'Collaps', kodik:'Kodik', videocdn:'VideoCDN', alloha:'Alloha', turbo:'Turbo', hdvb:'HDVB', ashdi:'Ashdi', vibix:'Vibix', voidboost:'Voidboost', cdnmovies:'CDNMovies', bofcc:'BOFCC' };

  async function fetchKpPlayers(kp) {
    const urls = [
      `https://fbcdnplayer.com/api/players?kinopoisk=${encodeURIComponent(kp)}`,
      `https://fbcdnplayer.com/api/players?kinopoisk_id=${encodeURIComponent(kp)}`
    ];
    let list = [];
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        const data = await res.json();
        const arr = (data && data.data) ? data.data : [];
        if (arr.length) { list = arr; break; }
      } catch {}
    }
    const out = [];
    const seen = new Set();
    for (const p of list) {
      if (!p || !p.iframeUrl) continue;
      const type = String(p.type || '').trim().toLowerCase();
      if (BLOCKED_PLAYERS.has(type)) continue;
      const key = String(p.iframeUrl);
      if (seen.has(key)) continue;
      seen.add(key);
      const name = PLAYER_NAME_MAP[type] || (p.type ? String(p.type) : 'Плеер');
      let playUrl = p.iframeUrl;
      if (Array.isArray(p.translations) && p.translations.length) {
        const t = p.translations.find(x => x && x.iframeUrl) || p.translations[0];
        if (t && t.iframeUrl) playUrl = t.iframeUrl;
      }
      out.push({ type:'embed', url: playUrl, label: name, provider: type });
    }
    // Add direct fallbacks at end (dedup)
    BOSSER_PLAYERS.forEach((fn, i) => {
      const u = fn(kp);
      if (!seen.has(u)) { seen.add(u); out.push({ type:'embed', url: u, label: `Источник ${i+1}`, provider: 'direct' }); }
    });
    return out;
  }

  function getFallbackPlayers(kp) {
    // Direct clean embed mirrors (same style as reference). Put first as most reliable fallback.
    const ordered = [
      (id) => `https://api.kinogram.best/embed/kp/${encodeURIComponent(id)}?sw=no`,
      (id) => `https://api.delivembd.ws/embed/kp/${encodeURIComponent(id)}?sw=no`,
      (id) => `https://api.linktodo.ws/embed/kp/${encodeURIComponent(id)}?sw=no`,
    ];
    return ordered.map((fn, i) => ({ type:'embed', url: fn(kp), label: `Источник ${i+1}`, provider:'direct' }));
  }

  let currentPlayers = [];
  let currentPlayerIndex = 0;

  function renderPlayerSwitch(players, activeIndex=0) {
    const ps = $('#player-switch');
    const btns = $('#player-switch-btns');
    currentPlayers = players || [];
    currentPlayerIndex = activeIndex;
    if (!currentPlayers.length) {
      ps.style.display = 'none';
      btns.innerHTML = '';
      return;
    }
    ps.style.display = 'flex';
    btns.innerHTML = currentPlayers.map((p, i) =>
      `<button class="chip ${i===activeIndex?'active':''}" data-player="${i}" type="button">${esc(p.label || ('Плеер '+(i+1)))}</button>`
    ).join('');
  }

  async function preparePlayersFor(m) {
    const ps = $('#player-switch');
    ps.style.display = 'none';
    $('#player-switch-btns').innerHTML = '';
    currentPlayers = [];
    currentPlayerIndex = 0;

    const saved = getSavedSource(m.id);
    if (saved) {
      renderPlayerSwitch([], 0);
      return [ { ...saved, label: saved.label || 'Мой источник', isCustom:true } ];
    }
    if (m.free && m.watch && m.watch.type === 'mp4') {
      renderPlayerSwitch([], 0);
      return [m.watch];
    }
    if (m.kp) {
      // show fallback immediately while loading real list
      const fallback = getFallbackPlayers(m.kp);
      renderPlayerSwitch(fallback, 0);
      try {
        const list = await fetchKpPlayers(m.kp);
        // only apply if modal still on same title
        if (currentModalId !== m.id) return list.length ? list : fallback;
        const players = list.length ? list : fallback;
        renderPlayerSwitch(players, 0);
        return players;
      } catch (e) {
        if (currentModalId === m.id) renderPlayerSwitch(fallback, 0);
        return fallback;
      }
    }
    if (m.trailer) return [{ type:'youtube', id:m.trailer, label:'Трейлер' }];
    return [];
  }

  function openModal(id) {
    const m = getById(id);
    if (!m) return;
    currentModalId = id;
    pushHistory(id);

    $('#modal-eyebrow').textContent = `БОСССЕР / ${typeLabel(m.type)}`;
    $('#modal-title').textContent = m.title;
    $('#modal-desc').textContent = m.desc;
    $('#modal-meta').innerHTML = `
      <span class="meta-rating"><span class="meta-star">★</span> ${m.rating.toFixed(1)}</span>
      <span class="meta-muted">${m.year}</span>
      <span class="meta-dot">•</span>
      <span class="meta-muted">${esc(m.duration)}</span>
      <span class="meta-dot">•</span>
      <span class="meta-muted">${esc(m.genres.slice(0,3).join(', '))}</span>
      <span class="meta-badge">${esc(m.age)}</span>
    `;
    $('#modal-hero-bg').style.backgroundImage = `url('${backdropUrl(m)}')`;
    $('#fact-year').textContent = String(m.year);
    $('#fact-genre').textContent = m.genres.join(', ');
    $('#fact-duration').textContent = m.duration;
    $('#fact-country').textContent = m.country;
    $('#fact-rating').textContent = `★ ${m.rating.toFixed(1)} / 10`;
    $('#fact-age').textContent = m.age;

    resetPlayer();
    const saved = getSavedSource(m.id);
    const watchBtnText = $('#modal-watch-text');
    if (m.free) watchBtnText.textContent = 'Смотреть бесплатно';
    else if (m.kp) watchBtnText.textContent = 'Смотреть';
    else if (m.watch && m.watch.type === 'mp4') watchBtnText.textContent = 'Смотреть';
    else watchBtnText.textContent = 'Смотреть трейлер';

    $('#modal-player-label').textContent = m.free ? 'Бесплатный просмотр' : (m.kp ? 'Плеер' : 'Плеер');
    $('#modal-player-note').textContent = m.kp ? 'Подбираем источники…' : (m.free ? 'Встроенный плеер' : 'Трейлер / свой источник');
    $('#modal-player-hint').textContent = m.free
      ? 'Нажмите «Смотреть бесплатно» — фильм доступен прямо здесь'
      : (m.kp ? 'Нажмите «Смотреть», чтобы запустить плеер на сайте' : 'Нажмите «Смотреть», чтобы запустить плеер');
    $('#modal-player-hint2').textContent = m.free
      ? 'Это открытый фильм (свободный доступ).'
      : (m.kp ? 'Подключаем рабочие источники по базе. Если не грузится — переключите источник.' : 'Для этого тайтла можно добавить свою прямую ссылку на видео ниже.');
    $('#modal-source-input').value = saved ? (saved.url || (saved.id ? `https://www.youtube.com/watch?v=${saved.id}` : '')) : '';

    renderPlayerSwitch([], 0);

    // similar
    const similar = MOVIES.filter(x => x.id !== m.id && (x.type === m.type || x.genres.some(g => m.genres.includes(g))))
      .sort((a,b)=> {
        const as = (a.type===m.type?2:0) + a.genres.filter(g=>m.genres.includes(g)).length;
        const bs = (b.type===m.type?2:0) + b.genres.filter(g=>m.genres.includes(g)).length;
        return bs-as || b.rating-a.rating;
      }).slice(0, 10);
    $('#modal-similar-row').innerHTML = similar.map(s => cardHTML(s)).join('');

    syncModalFav(id);

    $('#modal').classList.add('open');
    $('#modal').setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // prefetch players list (non-blocking)
    preparePlayersFor(m).then((list) => {
      if (currentModalId !== m.id) return;
      if (list && list.length) {
        $('#modal-player-note').textContent = m.kp ? `Доступно источников: ${list.length}` : ($('#modal-player-note').textContent);
      } else if (m.kp) {
        $('#modal-player-note').textContent = 'Источники не найдены (можно вставить свою ссылку)';
      }
    });
  }

  function resetPlayer() {
    const iframe = $('#modal-iframe');
    const video = $('#modal-video');
    iframe.src = '';
    iframe.style.display = 'none';
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.style.display = 'none';
    $('#modal-player-placeholder').classList.remove('hidden');
  }

  function closeModal() {
    $('#modal').classList.remove('open');
    $('#modal').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    resetPlayer();
    currentModalId = null;
    if (state.route === 'my') renderMy();
    if (state.route === 'home') renderHome();
  }

  function syncModalFav(id) {
    const liked = isFav(id);
    const btn = $('#modal-fav');
    btn.classList.toggle('liked', liked);
    $('#modal-fav-text').textContent = liked ? 'В моём списке' : 'В мой список';
    const ico = $('#modal-fav-ico path');
    if (ico) ico.setAttribute('fill', liked ? 'currentColor' : 'none');
  }

  function setPlayerLoading(on, text) {
    let el = $('#player-loading');
    if (!el) {
      el = document.createElement('div');
      el.id = 'player-loading';
      el.className = 'player-loading';
      el.innerHTML = '<div class="player-loading-inner"><div class="player-spinner"></div><div class="player-loading-text"></div></div>';
      $('#modal-player-frame').appendChild(el);
    }
    el.querySelector('.player-loading-text').textContent = text || 'Загружаем плеер...';
    el.style.display = on ? 'flex' : 'none';
  }

  function playSource(src, autoplay=true) {
    if (!src) { showToast('Нет источника для воспроизведения'); return; }
    const iframe = $('#modal-iframe');
    const video = $('#modal-video');
    resetPlayer();
    $('#modal-player-placeholder').classList.add('hidden');

    if (src.type === 'youtube') {
      iframe.style.display = 'block';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = `https://www.youtube.com/embed/${src.id}?autoplay=${autoplay?1:0}&rel=0&modestbranding=1&color=white`;
      $('#modal-player-note').textContent = 'YouTube';
      $('#modal-player-label').textContent = src.label || 'Трейлер';
      return;
    }

    if (src.type === 'embed') {
      setPlayerLoading(true, `Загружаем ${src.label || 'плеер'}...`);
      iframe.style.display = 'block';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media; web-share';
      iframe.referrerPolicy = 'origin';
      iframe.setAttribute('allowfullscreen', '');
      // Direct clean embeds (like PopcornCue reference) can use sandbox; third-party players should not.
      if (src.provider === 'direct') {
        iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-presentation allow-popups allow-popups-to-escape-sandbox');
      } else {
        iframe.removeAttribute('sandbox');
      }
      iframe.onload = () => { setPlayerLoading(false); };
      iframe.onerror = () => { setPlayerLoading(false); showToast('Источник не загрузился. Попробуйте другой.'); };
      iframe.src = src.url;
      $('#modal-player-note').textContent = src.provider === 'direct' ? 'Прямой источник' : 'Внешний плеер';
      $('#modal-player-label').textContent = src.label || 'Плеер';
      setTimeout(() => setPlayerLoading(false), 3500);
      const ext = $('#player-external'); if (ext) { ext.href = src.url; ext.style.display = 'inline-flex'; }
      return;
    }

    // mp4 / hls / direct url
    if (src.url) {
      const isDirectMedia = /\.(mp4|webm|ogg|m3u8)(\?|$)/i.test(src.url);
      if (isDirectMedia || src.type === 'mp4' || src.type === 'hls') {
        video.style.display = 'block';
        video.src = src.url;
        video.controls = true;
        video.playsInline = true;
        const p = video.play();
        if (p && p.catch) p.catch(() => { /* autoplay blocked; controls visible */ });
        $('#modal-player-note').textContent = src.isCustom ? 'Мой источник' : 'Встроенный плеер';
        $('#modal-player-label').textContent = src.label || 'Видео';
        if (src.type === 'hls' && !video.canPlayType('application/vnd.apple.mpegurl')) {
          showToast('HLS может не поддерживаться в этом браузере. Попробуйте MP4 или Safari.');
        }
        return;
      }
      // non-direct url fallback: try iframe
      setPlayerLoading(true, 'Загружаем источник...');
      iframe.style.display = 'block';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      iframe.referrerPolicy = 'origin';
      iframe.removeAttribute('sandbox');
      iframe.onload = () => { setPlayerLoading(false); };
      iframe.src = src.url;
      setTimeout(() => setPlayerLoading(false), 3500);
      $('#modal-player-note').textContent = src.isCustom ? 'Мой источник' : 'Встроенный плеер';
      $('#modal-player-label').textContent = src.label || 'Плеер';
      return;
    }
    showToast('Не удалось запустить источник');
  }

  async function playModalWatch() {
    const m = getById(currentModalId);
    if (!m) return;
    const saved = getSavedSource(m.id);
    if (saved) {
      playSource({ ...saved, label: saved.label || 'Мой источник', isCustom:true }, true);
      return;
    }
    if (m.free && m.watch && m.watch.type === 'mp4') {
      playSource(m.watch, true);
      return;
    }
    if (m.kp) {
      // use prepared list if available, else fetch now
      let players = currentPlayers && currentPlayers.length ? currentPlayers : null;
      if (!players) {
        setPlayerLoading(true, 'Подбираем рабочий источник...');
        try { players = await fetchKpPlayers(m.kp); } catch { players = getFallbackPlayers(m.kp); }
        if (currentModalId !== m.id) return;
        renderPlayerSwitch(players, 0);
        setPlayerLoading(false);
      }
      if (!players || !players.length) { showToast('Не нашёл источники. Попробуйте добавить свою ссылку.'); return; }
      currentPlayerIndex = 0;
      renderPlayerSwitch(players, 0);
      playSource(players[0], true);
      return;
    }
    if (m.trailer) { playSource({ type:'youtube', id:m.trailer, label:'Трейлер' }, true); return; }
    showToast('Добавьте ссылку на видео ниже');
  }

  function playModalTrailer() {
    const m = getById(currentModalId);
    if (!m || !m.trailer) { showToast('Трейлер для этого тайтла не найден'); return; }
    playSource({ type:'youtube', id:m.trailer, label:'Трейлер' }, true);
  }

  function openTrailer(m) {
    if (!m) return;
    openModal(m.id);
    // autoplay watch after modal opens
    setTimeout(() => { playModalWatch(); }, 120);
  }
  function closeLightbox() {
    $('#lightbox').classList.remove('open');
    $('#lightbox').setAttribute('aria-hidden', 'true');
    $('#lightbox-iframe').src = '';
    if (!$('#modal').classList.contains('open')) document.body.classList.remove('modal-open');
  }
  // ---------- EVENTS ----------
  function bindEvents() {
    // Header scroll
    const onScroll = () => {
      $('#header').classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Brand
    $('#brand').addEventListener('click', (e) => {
      e.preventDefault();
      navigate('home');
    });

    // Nav
    $$('.nav-link[data-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        const route = btn.dataset.route;
        if (route === 'movies') navigate('movies');
        else if (route === 'series') navigate('series');
        else navigate(route);
      });
    });

    // Mobile nav
    $$('.mobile-nav-btn[data-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        const route = btn.dataset.route;
        navigate(route);
      });
    });

    // Footer nav
    $$('.footer-col a[data-route], .row-link[data-goto], [data-goto]').forEach(a => {
      a.addEventListener('click', (e) => {
        const route = a.dataset.route || a.dataset.goto;
        if (!route) return;
        e.preventDefault();
        const filter = a.dataset.filter;
        if (filter) {
          const params = Object.fromEntries(new URLSearchParams(filter));
          navigate(route, params);
        } else {
          navigate(route);
        }
      });
    });

    // Footer genre links
    $$('.footer-col a[data-footer-genre]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const genre = a.dataset.footerGenre;
        navigate('catalog', { genre });
      });
    });

    // Genre strip
    $$('.genre-chip[data-genre]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigate('catalog', { genre: btn.dataset.genre });
      });
    });

    // Row arrows
    document.addEventListener('click', (e) => {
      const arrow = e.target.closest('.row-arrow[data-target]');
      if (!arrow) return;
      const scroller = document.getElementById(arrow.dataset.target);
      if (!scroller) return;
      const dir = Number(arrow.dataset.dir || 1);
      const amount = Math.max(scroller.clientWidth * 0.8, 320);
      scroller.scrollBy({ left: dir * amount, behavior: 'smooth' });
    });

    // Card click (delegation)
    document.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = favBtn.dataset.favId;
        const liked = toggleFav(id);
        refreshCardFavs(id, liked);
        if (state.route === 'my') renderMy();
        showToast(liked ? 'Добавлено в «Моё»' : 'Убрано из «Моё»');
        return;
      }

      const card = e.target.closest('.card[data-id], .top-item[data-id]');
      if (card) {
        // ignore if click was on a button inside that isn't card-fav
        if (e.target.closest('button') && !e.target.closest('.card-play')) return;
        const id = card.dataset.id;
        const playClicked = !!e.target.closest('.card-play');
        openModal(id);
        if (playClicked) {
          setTimeout(() => { playModalWatch(); }, 120);
        }
      }
    });

    // Keyboard activation for cards
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.card[data-id], .top-item[data-id]');
      if (!card) return;
      if (e.target.closest('button')) return;
      e.preventDefault();
      openModal(card.dataset.id);
    });

    // Search (header)
    const searchInput = $('#search-input');
    const searchClear = $('#search-clear');
    const searchWrap = $('#search');
    function syncSearchUI() {
      searchWrap.classList.toggle('has-value', !!searchInput.value.trim());
    }
    searchInput.addEventListener('input', () => {
      syncSearchUI();
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        syncSearchUI();
        searchInput.blur();
      }
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) {
          state.catalog.query = q;
          navigate('catalog', { q });
        }
      }
    });
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      syncSearchUI();
      searchInput.focus();
    });
    // "/" shortcut
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
        e.preventDefault();
        searchInput.focus();
      }
    });

    // Mobile search
    $('#mobile-search-btn').addEventListener('click', () => {
      $('#mobile-search').classList.add('open');
      setTimeout(() => $('#mobile-search-input').focus(), 60);
    });
    $('#mobile-search-back').addEventListener('click', closeMobileSearch);
    $('#mobile-search-input').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileSearch();
      if (e.key === 'Enter') {
        const q = $('#mobile-search-input').value.trim();
        if (q) {
          closeMobileSearch();
          state.catalog.query = q;
          navigate('catalog', { q });
        }
      }
    });
    function closeMobileSearch() {
      $('#mobile-search').classList.remove('open');
      $('#mobile-search-input').value = '';
    }

    // Catalog filters
    $('#filter-type').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-type]');
      if (!btn) return;
      state.catalog.type = btn.dataset.type;
      state.catalog.shown = 24;
      // if on movies/series route keep it as catalog with type
      if (state.route === 'movies' || state.route === 'series') state.route = 'catalog';
      updateCatalog();
    });
    $('#filter-genre').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-genre]');
      if (!btn) return;
      state.catalog.genre = btn.dataset.genre;
      state.catalog.shown = 24;
      updateCatalog();
    });
    $('#sort-select').addEventListener('change', (e) => {
      state.catalog.sort = e.target.value;
      state.catalog.shown = 24;
      updateCatalog();
    });
    $('#catalog-search').addEventListener('input', (e) => {
      state.catalog.query = e.target.value;
      state.catalog.shown = 24;
      updateCatalog();
    });
    $('#filters-reset').addEventListener('click', resetFilters);
    $('#empty-reset').addEventListener('click', resetFilters);
    function resetFilters() {
      state.catalog.type = 'all';
      state.catalog.genre = 'all';
      state.catalog.sort = 'trending';
      state.catalog.query = '';
      state.catalog.shown = 24;
      updateCatalog();
    }
    $('#catalog-more').addEventListener('click', () => {
      state.catalog.shown += 24;
      renderCatalog();
    });

    // Top tabs
    $('#top-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-top]');
      if (!btn) return;
      state.topType = btn.dataset.top;
      renderTop();
    });

    // Modal
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-backdrop').addEventListener('click', closeModal);
    $('#modal-watch').addEventListener('click', playModalWatch);
    $('#modal-trailer').addEventListener('click', playModalTrailer);
    $('#modal-placeholder-play').addEventListener('click', playModalWatch);
    $('#modal-source-apply').addEventListener('click', () => {
      const m = getById(currentModalId);
      if (!m) return;
      const url = $('#modal-source-input').value.trim();
      if (!url) { showToast('Вставьте ссылку на видео'); return; }
      const src = detectSource(url);
      if (!src) { showToast('Не удалось распознать ссылку'); return; }
      playSource(src, true);
      showToast('Источник включён. Можно сохранить для этого тайтла.');
    });
    $('#modal-source-save').addEventListener('click', () => {
      const m = getById(currentModalId);
      if (!m) return;
      const url = $('#modal-source-input').value.trim();
      if (!url) { saveSource(m.id, null); showToast('Сохранённый источник удалён'); $('#modal-source-input').value=''; return; }
      const src = detectSource(url);
      if (!src) { showToast('Не удалось распознать ссылку'); return; }
      saveSource(m.id, src);
      showToast('Ссылка сохранена для этого тайтла');
    });
    $('#modal-source-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); $('#modal-source-apply').click(); }
    });

    // player switch
    $('#player-switch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-player]');
      if (!btn) return;
      const idx = Number(btn.dataset.player || 0);
      if (!currentPlayers || !currentPlayers[idx]) return;
      currentPlayerIndex = idx;
      $$('#player-switch [data-player]').forEach((b, i) => b.classList.toggle('active', i === idx));
      playSource(currentPlayers[idx], true);
      showToast(`Включён источник: ${currentPlayers[idx].label || (idx+1)}`);
    });
    $('#modal-fav').addEventListener('click', () => {
      if (!currentModalId) return;
      const liked = toggleFav(currentModalId);
      syncModalFav(currentModalId);
      refreshCardFavs(currentModalId, liked);
      showToast(liked ? 'Добавлено в «Моё»' : 'Убрано из «Моё»');
    });
    $('#modal-share').addEventListener('click', async () => {
      const m = getById(currentModalId);
      if (!m) return;
      const text = `${m.title} (${m.year}) — БОСССЕР`;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Название скопировано');
      } catch {
        showToast('Не удалось скопировать');
      }
    });

    // Lightbox
    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-backdrop').addEventListener('click', closeLightbox);

    // Global ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#lightbox').classList.contains('open')) { closeLightbox(); return; }
        if ($('#modal').classList.contains('open')) { closeModal(); return; }
        if ($('#mobile-search').classList.contains('open')) { closeMobileSearch(); return; }
      }
    });

    // My page
    $('#my-go-catalog').addEventListener('click', () => navigate('catalog'));
    $('#clear-history').addEventListener('click', () => {
      saveHistory([]);
      renderMy();
      showToast('История очищена');
    });

    // Hash change
    window.addEventListener('hashchange', () => {
      const { path, params } = parseHash();
      state.route = path;
      renderRoute(path, params);
    });

    // Resize: reposition nav pill
    window.addEventListener('resize', () => {
      positionNavPill();
    });
  }
  // ---------- NAV PILL ----------
  function positionNavPill() {
    const nav = $('#nav');
    const pill = $('#nav-pill');
    const active = $('.nav-link.active', nav);
    if (!nav || !pill || !active) return;
    const navRect = nav.getBoundingClientRect();
    const r = active.getBoundingClientRect();
    const left = r.left - navRect.left;
    pill.style.width = r.width + 'px';
    pill.style.transform = `translateX(${left}px)`;
    pill.style.opacity = '1';
  }


  // ---------- INIT ----------
  function init() {
    bindEvents();
    initHero();
    syncFavBadges();

    const { path, params } = parseHash();
    state.route = path;
    renderRoute(path, params);
    positionNavPill();
  }

  // image fallback
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.dataset.fallbackTried === '1') {
      // final placeholder
      if (img.dataset.fallbackDone) return;
      img.dataset.fallbackDone = '1';
      img.style.objectFit = 'cover';
      img.style.background = 'linear-gradient(135deg,#2b2b36,#14141a)';
      const title = (img.alt || 'БОСССЕР').slice(0, 26);
      img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 600'>
          <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#2b2b36'/><stop offset='100%' stop-color='#14141a'/></linearGradient></defs>
          <rect width='400' height='600' fill='url(#g)'/>
          <circle cx='200' cy='255' r='46' fill='none' stroke='#e50914' stroke-width='4'/>
          <polygon points='188,237 224,255 188,273' fill='#e50914'/>
          <text x='200' y='350' font-family='Arial,sans-serif' font-size='28' fill='#f5f5f7' text-anchor='middle' font-weight='700'>БОСССЕР</text>
          <text x='200' y='390' font-family='Arial,sans-serif' font-size='14' fill='#b0b0bb' text-anchor='middle'>${title}</text>
        </svg>`
      );
      return;
    }
    const altSrc = img.dataset.fallbackSrc;
    if (altSrc && img.src !== altSrc) {
      img.dataset.fallbackTried = '1';
      img.src = altSrc;
      return;
    }
    // no alt src -> placeholder
    img.dataset.fallbackTried = '1';
    img.dispatchEvent(new Event('error'));
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

