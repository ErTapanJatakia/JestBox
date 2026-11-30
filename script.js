/* JestBox local-first interface with on-device display preferences. */
const LOCALES=[
 {code:"en-US",label:"American English (en-US)",country:"United States of America"},
 {code:"es-PE",label:"Peruvian Spanish (es-PE)",country:"Republic of Peru"},
 {code:"ru-RU",label:"Russian (ru-RU)",country:"Russian Federation"},
 {code:"es-ES",label:"Spanish (es-ES)",country:"Kingdom of Spain"},
 {code:"en-IN",label:"Indian English (en-IN)",country:"Republic of India"},
 {code:"hi-IN",label:"Indian Hindi (hi-IN)",country:"Republic of India"},
 {code:"ur-IN",label:"Indian Urdu (ur-IN)",country:"Republic of India"},
 {code:"ur-PK",label:"Pakistani Urdu (ur-PK)",country:"Islamic Republic of Pakistan"}
];
const LOCALE_LABELS={
  "en-US": {
    "en-US": "American English",
    "es-PE": "Peruvian Spanish",
    "ru-RU": "Russian",
    "es-ES": "Spanish",
    "en-IN": "Indian English",
    "hi-IN": "Indian Hindi",
    "ur-IN": "Indian Urdu",
    "ur-PK": "Pakistani Urdu"
  },
  "es-PE": {
    "en-US": "Inglés estadounidense",
    "es-PE": "Español peruano",
    "ru-RU": "Ruso",
    "es-ES": "Español",
    "en-IN": "Inglés de India",
    "hi-IN": "Hindi de India",
    "ur-IN": "Urdu de India",
    "ur-PK": "Urdu de Pakistán"
  },
  "ru-RU": {
    "en-US": "Американский английский",
    "es-PE": "Перуанский испанский",
    "ru-RU": "Русский",
    "es-ES": "Испанский",
    "en-IN": "Индийский английский",
    "hi-IN": "Индийский хинди",
    "ur-IN": "Индийский урду",
    "ur-PK": "Пакистанский урду"
  },
  "es-ES": {
    "en-US": "Inglés estadounidense",
    "es-PE": "Español peruano",
    "ru-RU": "Ruso",
    "es-ES": "Español",
    "en-IN": "Inglés de la India",
    "hi-IN": "Hindi de la India",
    "ur-IN": "Urdu de la India",
    "ur-PK": "Urdu de Pakistán"
  },
  "en-IN": {
    "en-US": "American English",
    "es-PE": "Peruvian Spanish",
    "ru-RU": "Russian",
    "es-ES": "Spanish",
    "en-IN": "Indian English",
    "hi-IN": "Indian Hindi",
    "ur-IN": "Indian Urdu",
    "ur-PK": "Pakistani Urdu"
  },
  "hi-IN": {
    "en-US": "अमेरिकी अंग्रेज़ी",
    "es-PE": "पेरूवियन स्पेनिश",
    "ru-RU": "रूसी",
    "es-ES": "स्पेनिश",
    "en-IN": "भारतीय अंग्रेज़ी",
    "hi-IN": "भारतीय हिंदी",
    "ur-IN": "भारतीय उर्दू",
    "ur-PK": "पाकिस्तानी उर्दू"
  },
  "ur-IN": {
    "en-US": "امریکی انگریزی",
    "es-PE": "پیرو کی ہسپانوی",
    "ru-RU": "روسی",
    "es-ES": "ہسپانوی",
    "en-IN": "بھارتی انگریزی",
    "hi-IN": "بھارتی ہندی",
    "ur-IN": "بھارتی اردو",
    "ur-PK": "پاکستانی اردو"
  },
  "ur-PK": {
    "en-US": "امریکی انگریزی",
    "es-PE": "پیرو کی ہسپانوی",
    "ru-RU": "روسی",
    "es-ES": "ہسپانوی",
    "en-IN": "بھارتی انگریزی",
    "hi-IN": "بھارتی ہندی",
    "ur-IN": "بھارتی اردو",
    "ur-PK": "پاکستانی اردو"
  }
};
const COUNTRY_LABELS={
  "en-US": {
    "en-US": "United States of America",
    "es-PE": "Republic of Peru",
    "ru-RU": "Russian Federation",
    "es-ES": "Kingdom of Spain",
    "en-IN": "Republic of India",
    "hi-IN": "Republic of India",
    "ur-IN": "Republic of India",
    "ur-PK": "Islamic Republic of Pakistan"
  },
  "es-PE": {
    "en-US": "Estados Unidos de América",
    "es-PE": "República del Perú",
    "ru-RU": "Federación de Rusia",
    "es-ES": "Reino de España",
    "en-IN": "República de la India",
    "hi-IN": "República de la India",
    "ur-IN": "República de la India",
    "ur-PK": "República Islámica de Pakistán"
  },
  "ru-RU": {
    "en-US": "Соединённые Штаты Америки",
    "es-PE": "Республика Перу",
    "ru-RU": "Российская Федерация",
    "es-ES": "Королевство Испания",
    "en-IN": "Республика Индия",
    "hi-IN": "Республика Индия",
    "ur-IN": "Республика Индия",
    "ur-PK": "Исламская Республика Пакистан"
  },
  "es-ES": {
    "en-US": "Estados Unidos de América",
    "es-PE": "República del Perú",
    "ru-RU": "Federación de Rusia",
    "es-ES": "Reino de España",
    "en-IN": "República de la India",
    "hi-IN": "República de la India",
    "ur-IN": "República de la India",
    "ur-PK": "República Islámica de Pakistán"
  },
  "en-IN": {
    "en-US": "United States of America",
    "es-PE": "Republic of Peru",
    "ru-RU": "Russian Federation",
    "es-ES": "Kingdom of Spain",
    "en-IN": "Republic of India",
    "hi-IN": "Republic of India",
    "ur-IN": "Republic of India",
    "ur-PK": "Islamic Republic of Pakistan"
  },
  "hi-IN": {
    "en-US": "संयुक्त राज्य अमेरिका",
    "es-PE": "पेरू गणराज्य",
    "ru-RU": "रूसी संघ",
    "es-ES": "स्पेन का साम्राज्य",
    "en-IN": "भारत गणराज्य",
    "hi-IN": "भारत गणराज्य",
    "ur-IN": "भारत गणराज्य",
    "ur-PK": "इस्लामी गणराज्य पाकिस्तान"
  },
  "ur-IN": {
    "en-US": "ریاستہائے متحدہ امریکہ",
    "es-PE": "جمہوریہ پیرو",
    "ru-RU": "روسی وفاق",
    "es-ES": "مملکتِ اسپین",
    "en-IN": "جمہوریہ بھارت",
    "hi-IN": "جمہوریہ بھارت",
    "ur-IN": "جمہوریہ بھارت",
    "ur-PK": "اسلامی جمہوریہ پاکستان"
  },
  "ur-PK": {
    "en-US": "ریاستہائے متحدہ امریکہ",
    "es-PE": "جمہوریہ پیرو",
    "ru-RU": "روسی وفاق",
    "es-ES": "مملکتِ اسپین",
    "en-IN": "جمہوریہ بھارت",
    "hi-IN": "جمہوریہ بھارت",
    "ur-IN": "جمہوریہ بھارت",
    "ur-PK": "اسلامی جمہوریہ پاکستان"
  }
};
const localeDisplay=code=>LOCALE_LABELS[locale][code]+" ("+code+")";
const CATS=["all","everyday","work","tech","food","wordplay","characters","city","culture-contrasts","marriage","middle-class-life","relatives","romance","satire","trickster-stories","uncle-cheesy"];
const CATEGORY_IDS=localeCode=>localeCode==="en-IN"?["all","characters","city","culture-contrasts","everyday","food","marriage","middle-class-life","relatives","romance","satire","tech","trickster-stories","uncle-cheesy","work","wordplay"]:CATS.slice(0,6);
const THEMES=[["Midnight Pop","#101827","#1b2940","#f8f9ff","#c1cce0","#8092ad","#75e6da"],["Sunrise Punch","#261a24","#3c2934","#fff8f1","#f1cbd0","#bd8995","#ffb86b"],["Mint Condition","#10251f","#1b3930","#f0fff8","#c0e6d5","#6f9f89","#8cf0c2"],["Berry Blast","#26152d","#3c2447","#fff6ff","#e6cbe9","#a77bb0","#f0a6ff"],["Ocean Giggles","#0c2232","#16364b","#f0fbff","#bddbe9","#6c9fb7","#7bdcff"],["Citrus Circus","#252611","#3b3d1b","#ffffed","#e4e5b8","#a8a96a","#eaff70"],["Rose Roast","#2a171d","#43252e","#fff7f8","#edcbd2","#b78391","#ff9eb5"],["Lavender LOL","#201b32","#332b4b","#faf7ff","#d7cbed","#9b8bb9","#c9b1ff"],["Paper & Ink","#f4f0e7","#fffdf7","#20252b","#414b56","#6d7884","#075d68"],["Mono Mayhem","#111111","#222222","#ffffff","#eeeeee","#aaaaaa","#ffffff"]];
const THEME_NAMES={
"en-US":["Midnight Pop","Sunrise Punch","Mint Condition","Berry Blast","Ocean Giggles","Citrus Circus","Rose Roast","Lavender LOL","Paper & Ink","Mono Mayhem"],
"es-PE":["Noche de neón","Amanecer con chispa","Menta fresca","Explosión de bayas","Risas oceánicas","Circo cítrico","Rosa descarada","LOL lavanda","Papel y tinta","Caos monocromo"],
"ru-RU":["Полночный драйв","Утренний заряд","Мятная свежесть","Ягодный взрыв","Океан смеха","Цитрусовый цирк","Розовый сарказм","Лавандовый LOL","Бумага и чернила","Монохромный хаос"],
"es-ES":["Noche de neón","Amanecer con chispa","Menta fresca","Explosión de frutos rojos","Risas oceánicas","Circo cítrico","Rosa descarada","LOL lavanda","Papel y tinta","Caos monocromo"],
"en-IN":["Midnight Masala","Sunrise Chai","Minty Fresh","Berry Blast","Ocean Giggles","Citrus Circus","Rose Roast","Lavender LOL","Paper & Ink","Mono Mayhem"],
"hi-IN":["आधी रात की मस्ती","सूर्योदय की चुटकी","पुदीने की ताज़गी","बेरी धमाका","समंदर की हँसी","साइट्रस सर्कस","गुलाबी ठहाका","लैवेंडर LOL","कागज़ और स्याही","मोनोक्रोम मस्ती"],
"ur-IN":["نصف شب کی رونق","صبح کی چٹکی","پودینے کی تازگی","بیری کی بہار","سمندر کی ہنسی","ترش پھلوں کا تماشا","گلابی قہقہہ","لیونڈر کی لطافت","کاغذ اور سیاہی","یک رنگی ہنگامہ"],
"ur-PK":["رات کی محفل","صبح کا چسکا","پودینے کی ٹھنڈک","بیری کا دھماکا","سمندر کی شوخی","ترش پھلوں کا میلہ","گلابی گپ شپ","ارغوانی قہقہے","کاغذ قلم","سیاہ سفید شرارت"]
};
const UI={
"en-US":{disableFailed:"Local opt-out is saved, but the existing push token could not be deleted. Notifications may continue until token deletion succeeds.",eyebrow:"THE DAILY DOSE OF HA-HA",headline:"Tiny app. Ridiculously large grin.",intro:"Local laughs, zero signal drama. Your phone's funniest offline passenger.",localeEyebrow:"PICK YOUR COMEDY ZIP CODE",localeHeading:"Where should we borrow the punchlines from?",localeLabel:"Joke Language & Region",localeHelp:"Search by Language, Locale Code, or Country.",daily:"TODAY'S DOSE OF HA-HA",random:"FRESHLY BAKED GIGGLE",category:"Comedy Aisle",cats:["All Jokes","Everyday Life","Work & Study","Tech & Internet","Food & Drink","Wordplay"],another:"Hit me with another",copy:"Copy",share:"Share the Giggle",copied:"Joke copied. Go make someone smile!",copyFail:"Copy failed here. Select the joke text to copy it.",privacy:"Privacy at JestBox",access:"Accessibility Statement",footer:"Offline-first laughs. No account needed.",launch:"Pocket-sized local laughs.\nOffline-first.\nNo account needed.\nYour phone's funny sidekick.",skip:"Tap anywhere to skip the grand entrance.",theme:"Pick your flavour of fabulous",settings:"Settings & Superpowers",welcome:"Welcome to JestBox",themesAria:"Available themes",a11y:"Accessibility",large:"Larger Text",contrast:"Extra contrast",motion:"Reduce Motion",scale:"Text Size",underline:"Underline Links",targets:"Larger Touch Targets",spacing:"More Line Spacing",focus:"Stronger Focus Outline",themesTitle:"Themes",themesHint:"Pick your flavor of",note:"Saved on this device.",shareTitle:"Share a laugh",native:"Open device sharing apps",shareCopy:"Copy joke text",shareError:"Your device could not open its share panel. Copy the joke instead.",shared:"The giggle has left the building.",jokeTitle:"A joke from JestBox",skipMain:"Skip to main content",close:"Close",loading:"Loading a little laugh…",wcagTitle:"WCAG 2.2 guidance",wcagAlt:"WCAG 2.2 Level AA reference graphic",description:"JestBox: locally packed laughs, made for your language and offline moments."},
"es-PE":{disableFailed:"Se guardó la desactivación local, pero no se pudo eliminar el token push existente. Las notificaciones podrían continuar hasta que se elimine.",eyebrow:"TU DOSIS DIARIA DE JA, JA, JA",headline:"Una app chiquita. Una carcajada grandota.",intro:"Humor local, cero dramas de señal. Tu copiloto de risas sin internet.",localeEyebrow:"ELIGE TU CÓDIGO POSTAL DEL HUMOR",localeHeading:"¿De dónde traemos los remates?",localeLabel:"Idioma y región de los chistes",localeHelp:"Busca por idioma, código regional o país.",daily:"LA RISA DE HOY",random:"OTRA RISITA RECIÉN HECHA",category:"Pasillo de carcajadas",cats:["Todos los chistes","Vida cotidiana","Trabajo y estudios","Tecnología e internet","Comida y bebida","Juegos de palabras"],another:"¡Suelta otra!",copy:"Copiar",share:"Compartir la carcajada",copied:"¡Chiste copiado! Que empiece la sonrisa.",copyFail:"No se pudo copiar. Selecciona el texto para copiarlo.",privacy:"Privacidad en JestBox",access:"Declaración de accesibilidad",footer:"Risas sin conexión. No necesitas una cuenta.",launch:"Risas locales de bolsillo.\nPrimero sin conexión.\nNo necesitas una cuenta.\nTu compañero divertido del teléfono.",skip:"Toca para saltarte la entrada triunfal.",theme:"Elige tu sabor de diversión",settings:"Ajustes y superpoderes",welcome:"Te damos la bienvenida a JestBox",themesAria:"Temas disponibles",a11y:"Accesibilidad",large:"Texto más grande",contrast:"Más contraste",motion:"Reducir movimiento",scale:"Tamaño del texto",underline:"Subrayar enlaces",targets:"Áreas táctiles más grandes",spacing:"Más espacio entre líneas",focus:"Resaltar mejor el foco",themesTitle:"Temas",themesHint:"Elige tu estilo de",note:"Guardado en este dispositivo.",shareTitle:"Comparte una carcajada",native:"Abrir apps para compartir",shareCopy:"Copiar el chiste",shareError:"El dispositivo no abrió el menú. Puedes copiar el chiste.",shared:"¡La carcajada ya salió!",jokeTitle:"Un chiste de JestBox",skipMain:"Saltar al contenido principal",close:"Cerrar",loading:"Cargando una risita…",wcagTitle:"Guía WCAG 2.2",wcagAlt:"Gráfico de referencia WCAG 2.2 nivel AA",description:"JestBox: chistes locales en tu idioma, listos para acompañarte sin conexión."},
"ru-RU":{disableFailed:"Локальное отключение сохранено, но удалить существующий push-токен не удалось. Уведомления могут продолжаться, пока токен не будет удалён.",eyebrow:"ЕЖЕДНЕВНАЯ ДОЗА ХА-ХА",headline:"Приложение маленькое, хохот — на весь район.",intro:"Местный юмор без капризов сети. Карманный пассажир хорошего настроения.",localeEyebrow:"ВЫБЕРИТЕ ЮМОР ПО ПРОПИСКЕ",localeHeading:"Откуда привезём смешные концовки?",localeLabel:"Язык и регион шуток",localeHelp:"Ищите по языку, коду региона или стране.",daily:"СЕГОДНЯШНЯЯ ПОРЦИЯ ХА-ХА",random:"ЕЩЁ ОДНА СВЕЖАЯ ШУТКА",category:"Отдел хорошего настроения",cats:["Все шутки","Повседневная жизнь","Работа и учёба","Технологии и интернет","Еда и напитки","Игра слов"],another:"Ну-ка, ещё!",copy:"Копировать",share:"Поделиться шуткой",copied:"Шутка скопирована. Пора улыбнуться!",copyFail:"Не удалось скопировать. Выделите текст вручную.",privacy:"Конфиденциальность в JestBox",access:"Заявление о доступности",footer:"Офлайн-развлечения. Аккаунт не нужен.",launch:"Юмор всегда под рукой.\nРаботает офлайн.\nАккаунт не нужен.\nВаш весёлый спутник в телефоне.",skip:"Коснитесь экрана, чтобы пропустить выход.",theme:"Выберите цвет хорошего настроения",settings:"Настройки и суперспособности",welcome:"Добро пожаловать в JestBox",themesAria:"Доступные темы",a11y:"Доступность",large:"Увеличенный текст",contrast:"Повышенная контрастность",motion:"Уменьшить анимацию",scale:"Размер текста",underline:"Подчёркивать ссылки",targets:"Увеличить области нажатия",spacing:"Увеличить межстрочный интервал",focus:"Усилить выделение фокуса",themesTitle:"Темы",themesHint:"Выберите свой стиль:",note:"Сохранено на этом устройстве.",shareTitle:"Поделитесь смехом",native:"Открыть приложения для отправки",shareCopy:"Скопировать шутку",shareError:"Не удалось открыть меню отправки. Можно скопировать шутку.",shared:"Шутка отправилась покорять мир.",jokeTitle:"Шутка от JestBox",skipMain:"Перейти к основному содержимому",close:"Закрыть",loading:"Загружаем шутку…",wcagTitle:"Руководство WCAG 2.2",wcagAlt:"Справочная графика WCAG 2.2 уровня AA",description:"JestBox: местные шутки на вашем языке, всегда под рукой даже без интернета."},
"es-ES":{disableFailed:"Se ha guardado la desactivación local, pero no se pudo eliminar el token push existente. Las notificaciones podrían continuar hasta que se elimine.",welcome:"Te damos la bienvenida a JestBox",themesAria:"Temas disponibles",eyebrow:"TU RACIÓN DIARIA DE JA, JA, JA",headline:"Una app pequeñita. Un ataque de risa enorme.",intro:"Humor de aquí, cero dramas de cobertura. Tu copiloto de carcajadas sin conexión.",localeEyebrow:"ELIGE TU CÓDIGO POSTAL DEL HUMOR",localeHeading:"¿De dónde traemos los remates?",localeLabel:"Idioma y región de los chistes",localeHelp:"Busca por idioma, código regional o país.",daily:"LA RISA DE HOY",random:"OTRA CARCAJADA RECIÉN HECHA",category:"Pasillo de carcajadas",cats:["Todos los chistes","Vida cotidiana","Trabajo y estudios","Tecnología e internet","Comida y bebida","Juegos de palabras"],another:"¡Venga, otra!",copy:"Copiar",share:"Compartir la carcajada",copied:"¡Chiste copiado! Que empiece la sonrisa.",copyFail:"No se pudo copiar. Selecciona el texto.",privacy:"Privacidad en JestBox",access:"Declaración de accesibilidad",footer:"Risas sin conexión. No necesitas una cuenta.",launch:"Risas locales de bolsillo.\nPrimero sin conexión.\nNo necesitas una cuenta.\nTu compañero divertido del teléfono.",skip:"Toca para saltarte la entrada triunfal.",theme:"Elige tu toque de color",settings:"Ajustes y superpoderes",a11y:"Accesibilidad",large:"Texto más grande",contrast:"Más contraste",motion:"Reducir movimiento",scale:"Tamaño del texto",underline:"Subrayar enlaces",targets:"Áreas táctiles más grandes",spacing:"Más espacio entre líneas",focus:"Resaltar mejor el foco",themesTitle:"Temas",themesHint:"Elige tu estilo de",note:"Guardado en este dispositivo.",shareTitle:"Comparte una carcajada",native:"Abrir aplicaciones para compartir",shareCopy:"Copiar el chiste",shareError:"No se pudo abrir el menú. Puedes copiar el chiste.",shared:"¡La carcajada ya está de camino!",jokeTitle:"Un chiste de JestBox",skipMain:"Saltar al contenido principal",close:"Cerrar",loading:"Cargando una carcajada…",wcagTitle:"Guía WCAG 2.2",wcagAlt:"Gráfico de referencia WCAG 2.2 nivel AA",description:"JestBox: humor de aquí, en tu idioma y disponible sin conexión."},
"en-IN":{disableFailed:"Local opt-out is saved, but the existing push token could not be deleted. Notifications may continue until deletion succeeds.",welcome:"Welcome to JestBox",themesAria:"Available themes",eyebrow:"YOUR DAILY DOSE OF HA-HA",headline:"Small app. Full-volume laughter.",intro:"Desi-flavoured laughs, zero network nakhras. Your offline comedy companion.",localeEyebrow:"PICK YOUR COMEDY PIN CODE",localeHeading:"Which corner should supply today's punchlines?",localeLabel:"Joke Language & Region",localeHelp:"Search by Language, Locale Code, or Country.",daily:"TODAY'S MASALA OF MIRTH",random:"ONE MORE, EXTRA CRISPY",category:"Comedy Aisle",cats:["All Jokes","Characters","City","Culture Contrasts","Everyday Life","Food & Drink","Marriage","Middle-class Life","Relatives","Romance","Satire","Tech & Internet","Trickster Stories","Uncle / Cheesy","Work & Study","Wordplay"],another:"Arre, one more!",copy:"Copy",share:"Share the Giggle",copied:"Joke copied. Go make someone smile!",copyFail:"Could not copy. Select the joke text.",privacy:"Privacy at JestBox",access:"Accessibility Statement",footer:"Offline-first laughs. No account needed.",launch:"Pocket-sized local laughs.\nOffline-first.\nNo account needed.\nYour phone's funny sidekick.",skip:"Tap anywhere to skip the dramatic entry.",theme:"Choose your vibe",settings:"Settings & superpowers",a11y:"Accessibility",large:"Larger text",contrast:"Extra contrast",motion:"Reduce Motion",scale:"Text Size",underline:"Underline Links",targets:"Larger Touch Targets",spacing:"More Line Spacing",focus:"Stronger Focus Outline",themesTitle:"Themes",themesHint:"Pick your flavor of",note:"Saved on this device.",shareTitle:"Share a laugh",native:"Open device sharing apps",shareCopy:"Copy joke text",shareError:"Your device could not open sharing. Copy the joke instead.",shared:"The laugh has been dispatched.",jokeTitle:"A joke from JestBox",skipMain:"Skip to main content",close:"Close",loading:"Loading a little laugh…",wcagTitle:"WCAG 2.2 guidance",wcagAlt:"WCAG 2.2 Level AA reference graphic",description:"JestBox: desi-flavoured laughs in your language, ready even when the network takes a break."},
"hi-IN":{disableFailed:"स्थानीय रूप से बंद करने की सेटिंग सहेजी गई, लेकिन मौजूदा Push टोकन हटाया नहीं जा सका। टोकन हटने तक सूचनाएँ आ सकती हैं।",eyebrow:"हँसी की रोज़ाना खुराक",headline:"ऐप छोटी-सी, ठहाके पूरे मोहल्ले जितने!",intro:"देसी अंदाज़ का हास्य, नेटवर्क के नखरों से आज़ाद। जेब में रहने वाला हँसी का साथी।",localeEyebrow:"अपना हास्य-पिनकोड चुनें",localeHeading:"आज के चुटकुले किस कोने से मँगवाएँ?",localeLabel:"चुटकुलों की भाषा और क्षेत्र",localeHelp:"भाषा, क्षेत्र कोड या देश से खोजें।",daily:"आज की हँसी की खुराक",random:"चलो, एक और हो जाए!",category:"चुटकुलों की दुनिया",cats:["सभी चुटकुले","रोज़मर्रा की ज़िंदगी","काम और पढ़ाई","तकनीक और इंटरनेट","खाना-पीना","शब्दों की शरारत"],another:"अरे, एक और सुनाओ!",copy:"कॉपी करें",share:"हँसी साझा करें",copied:"चुटकुला कॉपी हो गया! अब किसी को हँसाएँ।",copyFail:"कॉपी नहीं हो पाया। पाठ चुनकर कॉपी करें।",privacy:"JestBox में आपकी निजता",access:"सुगम्यता वक्तव्य",footer:"ऑफ़लाइन हँसी। खाते की ज़रूरत नहीं।",launch:"जेब में देसी हँसी।\nऑफ़लाइन भी काम करे।\nखाते की ज़रूरत नहीं।\nआपके फोन का मज़ेदार साथी।",skip:"शानदार एंट्री छोड़ने के लिए कहीं भी टैप करें।",theme:"अपना रंग चुनें",settings:"सेटिंग्स और खास सुविधाएँ",welcome:"JestBox में आपका स्वागत है",themesAria:"उपलब्ध थीम",a11y:"सुगम्यता",large:"बड़ा पाठ",contrast:"अधिक कंट्रास्ट",motion:"गतिशीलता कम करें",scale:"पाठ का आकार",underline:"लिंक रेखांकित करें",targets:"बड़े स्पर्श क्षेत्र",spacing:"पंक्तियों के बीच अधिक जगह",focus:"फ़ोकस को स्पष्ट दिखाएँ",themesTitle:"थीम",themesHint:"अपना अंदाज़ चुनें",note:"इस डिवाइस पर सहेजा गया।",shareTitle:"हँसी साझा करें",native:"डिवाइस के शेयर ऐप खोलें",shareCopy:"चुटकुला कॉपी करें",shareError:"डिवाइस शेयर मेनू नहीं खोल पाया। चुटकुला कॉपी करें।",shared:"हँसी रवाना हो गई!",jokeTitle:"JestBox का चुटकुला",skipMain:"मुख्य सामग्री पर जाएँ",close:"बंद करें",loading:"एक छोटी-सी हँसी आ रही है…",wcagTitle:"WCAG 2.2 मार्गदर्शिका",wcagAlt:"WCAG 2.2 स्तर AA संदर्भ चित्र",description:"JestBox: आपकी भाषा में देसी हँसी, इंटरनेट के बिना भी हमेशा साथ।"},
"ur-IN":{disableFailed:"مقامی طور پر بند کرنے کی ترتیب محفوظ ہے، لیکن موجودہ Push ٹوکن حذف نہیں ہو سکا۔ ٹوکن حذف ہونے تک اطلاعات موصول ہو سکتی ہیں۔","eyebrow":"ہنسی کی روزانہ خوراک","headline":"چھوٹی سی ایپ، قہقہے بے حساب۔","intro":"اپنے رنگ کے لطیفے، انٹرنیٹ کے بغیر بھی۔","localeEyebrow":"اپنی ہنسی کی زبان چنیے","localeHeading":"آج کے قہقہے کس خطے سے آئیں؟","localeLabel":"لطیفوں کی زبان اور علاقہ","localeHelp":"زبان، علاقائی کوڈ یا ملک سے تلاش کریں۔","daily":"آج کی ہنسی کی خوراک","random":"تازہ تازہ قہقہہ","category":"لطیفوں کی محفل","cats":["تمام لطیفے","روزمرہ زندگی","کام اور تعلیم","ٹیکنالوجی اور انٹرنیٹ","کھانا پینا","لفظی شرارت"],"another":"چلیے، ایک اور!","copy":"نقل کریں","share":"ہنسی بانٹیں","copied":"لطیفہ نقل ہو گیا؛ اب کسی کو ہنسائیے!","copyFail":"نقل نہ ہو سکا۔ لطیفے کا متن منتخب کرکے نقل کریں۔","privacy":"JestBox کی رازداری","access":"رسائی پذیری کا بیان","footer":"آف لائن ہنسی۔ اکاؤنٹ کی ضرورت نہیں۔",launch:"جیب میں مقامی ہنسی۔\nآف لائن بھی کام کرے۔\nاکاؤنٹ کی ضرورت نہیں۔\nآپ کے فون کا خوش مزاج ساتھی۔","skip":"استقبالیہ چھوڑنے کے لیے کہیں بھی چھوئیں۔","theme":"اپنی پسند کے رنگ چنیے","settings":"ترتیبات اور خاص سہولتیں","welcome":"JestBox میں خوش آمدید","themesAria":"دستیاب رنگ","a11y":"رسائی پذیری","large":"بڑا متن","contrast":"زیادہ واضح تضاد","motion":"حرکت کم کریں","scale":"متن کا سائز","underline":"روابط کے نیچے لکیر","targets":"چھونے کے بڑے حصے","spacing":"سطروں میں زیادہ فاصلہ","focus":"انتخاب کو نمایاں کریں","themesTitle":"رنگوں کے انداز","themesHint":"اپنا پسندیدہ انداز چنیے","note":"اس آلے پر محفوظ ہے۔","shareTitle":"ہنسی بانٹیے","native":"فون کے اشتراک والے ایپس کھولیں","shareCopy":"لطیفہ نقل کریں","shareError":"فون اشتراک کا مینو نہیں کھول سکا۔ لطیفہ نقل کر لیجیے۔","shared":"ہنسی روانہ ہو گئی!","jokeTitle":"JestBox کا ایک لطیفہ","skipMain":"اصل مواد پر جائیں","close":"بند کریں","loading":"ایک چھوٹا سا قہقہہ آ رہا ہے…","wcagTitle":"ڈبلیو سی اے جی 2.2 رہنمائی","wcagAlt":"ڈبلیو سی اے جی 2.2 سطح اے اے حوالہ تصویر","description":"JestBox: آپ کی زبان میں مقامی لطیفے، انٹرنیٹ کے بغیر بھی۔"},
"ur-PK":{disableFailed:"مقامی طور پر بند کرنے کی ترتیب محفوظ ہو گئی ہے، لیکن موجودہ Push ٹوکن حذف نہیں ہو سکا۔ ٹوکن حذف ہونے تک اطلاعات آ سکتی ہیں۔","eyebrow":"روزانہ ہنسی کا تڑکا","headline":"ایپ چھوٹی، قہقہے فل سائز!","intro":"اپنے ماحول کے لطیفے، نیٹ ورک کے نخرے ختم۔","localeEyebrow":"اپنی مزاحیہ زبان منتخب کریں","localeHeading":"آج کی ہنسی کہاں سے منگوائیں؟","localeLabel":"لطیفوں کی زبان اور علاقہ","localeHelp":"زبان، لوکیل کوڈ یا ملک سے تلاش کریں۔","daily":"آج کا مزاحیہ ڈوز","random":"ایک اور تازہ لطیفہ","category":"مزاح کا اڈہ","cats":["تمام لطیفے","روزمرہ زندگی","کام اور پڑھائی","ٹیکنالوجی اور انٹرنیٹ","کھانا پینا","لفظوں کی جگت"],"another":"اور سنائیں جی!","copy":"کاپی کریں","share":"قہقہہ شیئر کریں","copied":"لطیفہ کاپی ہوگیا؛ اب دوستوں کی باری!","copyFail":"کاپی نہیں ہوا۔ متن منتخب کرکے کاپی کرلیں۔","privacy":"JestBox کی رازداری","access":"رسائی کی سہولتوں کا بیان","footer":"آف لائن ہنسی۔ اکاؤنٹ کی ضرورت نہیں۔",launch:"جیب میں مزاح کا پٹارا۔\nآف لائن بھی کام کرے۔\nاکاؤنٹ کی ضرورت نہیں۔\nآپ کا ڈیجیٹل ہم سفر۔","skip":"انٹری چھوڑنے کے لیے اسکرین کو کہیں بھی چھوئیں۔","theme":"اپنا پسندیدہ رنگ چنیں","settings":"ترتیبات اور اضافی سہولتیں","welcome":"JestBox میں آپ کا خیرمقدم ہے","themesAria":"دستیاب تھیمز","a11y":"رسائی کی سہولتیں","large":"بڑا متن","contrast":"مزید واضح تضاد","motion":"حرکت کم کریں","scale":"متن کا سائز","underline":"لنکس کے نیچے لکیر","targets":"بڑے ٹچ ایریاز","spacing":"سطروں میں زیادہ فاصلہ","focus":"فوکس کو نمایاں کریں","themesTitle":"تھیمز","themesHint":"اپنا انداز منتخب کریں","note":"اسی ڈیوائس پر محفوظ ہے۔","shareTitle":"ہنسی شیئر کریں","native":"ڈیوائس کی شیئرنگ ایپس کھولیں","shareCopy":"لطیفہ کاپی کریں","shareError":"ڈیوائس شیئر مینو نہیں کھول سکی۔ لطیفہ کاپی کرلیں۔","shared":"قہقہہ روانہ کردیا گیا!","jokeTitle":"JestBox کا لطیفہ","skipMain":"مرکزی مواد پر جائیں","close":"بند کریں","loading":"ایک مزے دار لطیفہ آرہا ہے…","wcagTitle":"ڈبلیو سی اے جی 2.2 رہنمائی","wcagAlt":"ڈبلیو سی اے جی 2.2 سطح اے اے حوالہ تصویر","description":"JestBox: آپ کے علاقے کی اردو میں لطیفے، انٹرنیٹ کے بغیر بھی۔"}

};
const PREF_KEY="jestbox.preferences.v1";const DEFAULT_PREFS={theme:0,textScale:85,extraContrast:false,reduceMotion:false,underlineLinks:false,largerTargets:false,lineSpacing:false,focusOutline:false};let prefs={...DEFAULT_PREFS};try{const saved=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");if(saved&&typeof saved==="object")prefs={...prefs,...saved}}catch{}prefs.theme=Number.isInteger(prefs.theme)&&prefs.theme>=0&&prefs.theme<THEMES.length?prefs.theme:0;prefs.textScale=Math.min(200,Math.max(50,Number(prefs.textScale)||85));const $=s=>document.querySelector(s),t=()=>UI[locale],list=()=>window.JESTBOX_JOKES?.[locale]||[];function savePrefs(){try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{}}const isSupportedLocale=code=>typeof code==="string"&&LOCALES.some(item=>item.code===code);const systemLocalePreferences=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];let locale=isSupportedLocale(prefs.locale)?prefs.locale:(globalThis.JestBoxLocaleDetection?.detectPreferredLocale(systemLocalePreferences,LOCALES.map(item=>item.code))||"en-US"),current=null,themeId=0;if(!isSupportedLocale(prefs.locale)){prefs.locale=locale;savePrefs()}
function cat(){const n=t().cats.findIndex(x=>x.toLowerCase()===$("#category-search").value.trim().toLowerCase());return CATEGORY_IDS(locale)[n<0?0:n]}
function closeCombo(input,menu){menu.hidden=true;input.setAttribute("aria-expanded","false")}
function renderLocaleOptions(query=""){const input=$("#locale-search"),menu=$("#locale-options"),q=query.toLocaleLowerCase();menu.replaceChildren();const matches=LOCALES.filter(x=>(localeDisplay(x.code)+" "+x.label+" "+x.country+" "+COUNTRY_LABELS[locale][x.code]+" "+LOCALE_LABELS[locale][x.code]+" "+x.code).toLocaleLowerCase().includes(q)).sort((a,b)=>localeDisplay(a.code).localeCompare(localeDisplay(b.code),locale,{sensitivity:"base"}));for(const item of matches){const b=document.createElement("button");b.type="button";b.className="combo-option";b.setAttribute("role","option");b.setAttribute("aria-selected",String(item.code===locale));const title=document.createElement("span"),country=document.createElement("small");title.textContent=localeDisplay(item.code);country.textContent=COUNTRY_LABELS[locale][item.code];b.append(title,country);b.addEventListener("click",()=>selectLocale(item.code));menu.append(b)}menu.hidden=matches.length===0;input.setAttribute("aria-expanded",String(!menu.hidden))}
function renderCategoryOptions(query=""){const input=$("#category-search"),menu=$("#category-options"),q=query.toLocaleLowerCase();menu.replaceChildren();const matches=t().cats.map((label,index)=>({label,index})).filter(x=>x.label.toLocaleLowerCase().includes(q)).sort((a,b)=>a.label.localeCompare(b.label,locale,{sensitivity:"base"}));for(const item of matches){const b=document.createElement("button");b.type="button";b.className="combo-option";b.setAttribute("role","option");b.setAttribute("aria-selected",String(item.index===CATEGORY_IDS(locale).indexOf(cat())));b.textContent=item.label;b.addEventListener("click",()=>selectCategory(item.index));menu.append(b)}menu.hidden=matches.length===0;input.setAttribute("aria-expanded",String(!menu.hidden))}
function selectLocale(code){if(!LOCALES.some(x=>x.code===code))return;locale=code;prefs.locale=code;savePrefs();const input=$("#locale-search");input.value=localeDisplay(code);input.focus();closeCombo(input,$("#locale-options"));applyLocale()}
function selectCategory(index){const input=$("#category-search");input.value=t().cats[index];input.focus();closeCombo(input,$("#category-options"));show()}
const secureRandomIndex=globalThis.JestBoxRandomIndex;
function show(mode="daily"){const a=list().filter(j=>cat()==="all"||(Array.isArray(j[0])?j[0]:[j[0]]).includes(cat()));if(!a.length){$("#joke-heading").textContent="";return}let i=mode==="daily"?Math.floor((Math.floor(Date.now()/86400000)+locale.length)%a.length):secureRandomIndex(a.length);if(a.length>1&&a[i]===current)i=(i+1)%a.length;current=a[i];$("#daily-label").textContent=mode==="daily"?t().daily:t().random;$("#joke-heading").textContent=current[1];const assigned=Array.isArray(current[0])?current[0]:[current[0]];$("#joke-category").textContent=assigned.map(id=>t().cats[CATEGORY_IDS(locale).indexOf(id)]).filter(Boolean).join(" · ")}
function localizeThemes(){document.querySelectorAll(".theme-choice").forEach((b,i)=>{b.textContent=THEME_NAMES[locale][i];b.setAttribute("aria-label",THEME_NAMES[locale][i])})}
const PUSH_UI={
"en-US":{title:"Notifications",disable:"Disable notifications",pending:"Notifications enabled. Push initialization starts the next time you open JestBox.",permissionRevoked:"Android notification permission is off. You can disable Push here or re-enable permission in Android settings.",disabled:"Notifications disabled on this device.",description:"Enable notifications only if you want to receive optional JestBox updates. You can change Android notification permission in system settings.",enable:"Enable notifications",enabled:"Notifications enabled on this device.",denied:"Permission not granted. You can try again or change it in Android settings.",unavailable:"Notification controls are available in the Android app."},
"es-PE":{title:"Notificaciones",disable:"Desactivar notificaciones",pending:"Notificaciones activadas. Se iniciarán al volver a abrir JestBox.",permissionRevoked:"El permiso de notificaciones de Android está desactivado. Puedes desactivar Push aquí o volver a activarlo en los ajustes.",disabled:"Notificaciones desactivadas en este dispositivo.",description:"Activa las notificaciones solo si deseas recibir novedades opcionales de JestBox. Puedes cambiar el permiso en los ajustes de Android.",enable:"Activar notificaciones",enabled:"Notificaciones activadas en este dispositivo.",denied:"No se concedió el permiso. Puedes intentarlo de nuevo o cambiarlo en los ajustes de Android.",unavailable:"Los controles de notificaciones están disponibles en la aplicación Android."},
"ru-RU":{title:"Уведомления",disable:"Отключить уведомления",pending:"Уведомления включены. Push запустится при следующем открытии JestBox.",permissionRevoked:"Разрешение Android на уведомления отключено. Здесь можно отключить Push или снова включить разрешение в настройках Android.",disabled:"Уведомления отключены на этом устройстве.",description:"Включайте уведомления, только если хотите получать необязательные новости JestBox. Разрешение можно изменить в настройках Android.",enable:"Включить уведомления",enabled:"Уведомления включены на этом устройстве.",denied:"Разрешение не предоставлено. Попробуйте снова или измените его в настройках Android.",unavailable:"Настройки уведомлений доступны в приложении для Android."},
"es-ES":{title:"Notificaciones",disable:"Desactivar notificaciones",pending:"Notificaciones activadas. Se iniciarán al volver a abrir JestBox.",permissionRevoked:"El permiso de notificaciones de Android está desactivado. Puedes desactivar Push aquí o volver a activarlo en los ajustes.",disabled:"Notificaciones desactivadas en este dispositivo.",description:"Activa las notificaciones solo si quieres recibir novedades opcionales de JestBox. Puedes cambiar el permiso en los ajustes de Android.",enable:"Activar notificaciones",enabled:"Notificaciones activadas en este dispositivo.",denied:"No se ha concedido el permiso. Puedes intentarlo de nuevo o cambiarlo en los ajustes de Android.",unavailable:"Los controles de notificaciones están disponibles en la aplicación Android."},
"en-IN":{title:"Notifications",disable:"Disable notifications",pending:"Notifications enabled. Push starts the next time you open JestBox.",permissionRevoked:"Android notification permission is off. You can disable Push here or re-enable permission in Android settings.",disabled:"Notifications disabled on this device.",description:"Enable notifications only if you want optional JestBox updates. You can change Android notification permission in system settings.",enable:"Enable notifications",enabled:"Notifications enabled on this device.",denied:"Permission not granted. Try again or change it in Android settings.",unavailable:"Notification controls are available in the Android app."},
"hi-IN":{title:"सूचनाएँ",disable:"सूचनाएँ बंद करें",pending:"सूचनाएँ चालू हैं। JestBox दोबारा खोलने पर शुरू होंगी।",permissionRevoked:"Android सूचना अनुमति बंद है। आप यहाँ Push बंद कर सकते हैं या Android सेटिंग में अनुमति फिर चालू कर सकते हैं।",disabled:"इस डिवाइस पर सूचनाएँ बंद हैं।",description:"JestBox के वैकल्पिक अपडेट पाने के लिए ही सूचनाएँ चालू करें। Android की सेटिंग में अनुमति बदली जा सकती है।",enable:"सूचनाएँ चालू करें",enabled:"इस डिवाइस पर सूचनाएँ चालू हैं।",denied:"अनुमति नहीं मिली। फिर से कोशिश करें या Android सेटिंग में बदलें।",unavailable:"सूचना नियंत्रण Android ऐप में उपलब्ध हैं।"},
"ur-IN":{title:"اطلاعات",disable:"اطلاعات بند کریں",pending:"اطلاعات فعال ہیں۔ JestBox دوبارہ کھولنے پر شروع ہوں گی۔",permissionRevoked:"Android اطلاعات کی اجازت بند ہے۔ آپ یہاں Push بند کر سکتے ہیں یا Android ترتیبات میں اجازت دوبارہ فعال کر سکتے ہیں۔",disabled:"اس ڈیوائس پر اطلاعات بند ہیں۔",description:"JestBox کی اختیاری تازہ کاریاں حاصل کرنے کے لیے ہی اطلاعات فعال کریں۔ اجازت Android کی ترتیبات میں تبدیل کی جا سکتی ہے۔",enable:"اطلاعات فعال کریں",enabled:"اس ڈیوائس پر اطلاعات فعال ہیں۔",denied:"اجازت نہیں ملی۔ دوبارہ کوشش کریں یا Android ترتیبات میں تبدیل کریں۔",unavailable:"اطلاعات کے اختیارات Android ایپ میں دستیاب ہیں۔"},
"ur-PK":{title:"اطلاعات",disable:"اطلاعات بند کریں",pending:"اطلاعات فعال ہیں۔ JestBox دوبارہ کھولنے پر شروع ہوں گی۔",permissionRevoked:"Android اطلاعات کی اجازت بند ہے۔ آپ یہاں Push بند کر سکتے ہیں یا Android ترتیبات میں اجازت دوبارہ فعال کر سکتے ہیں۔",disabled:"اس ڈیوائس پر اطلاعات بند ہیں۔",description:"JestBox کی اختیاری تازہ کاریاں حاصل کرنے کے لیے ہی اطلاعات فعال کریں۔ اجازت Android کی ترتیبات میں تبدیل کی جا سکتی ہے۔",enable:"اطلاعات فعال کریں",enabled:"اس ڈیوائس پر اطلاعات فعال ہیں۔",denied:"اجازت نہیں ملی۔ دوبارہ کوشش کریں یا Android ترتیبات میں تبدیل کریں۔",unavailable:"اطلاعات کے اختیارات Android ایپ میں دستیاب ہیں۔"}
};
const APP_UPDATE_UI={
"en-US":{title:"App updates",description:"Check for updates from RuStore when you choose. Updates use a flexible, user-confirmed flow.",check:"Check for updates",install:"Install update",complete:"Finish update",checking:"Checking RuStore for an update…",available:"An update is available. Choose Install update to continue.",current:"JestBox is up to date.",downloaded:"The update has downloaded. Choose Finish update to apply it.",downloading:"The update download is in progress. You can keep using JestBox; check again when it finishes.",cancelled:"You chose not to start the update. You can check again whenever you like.",starting:"Opening RuStore's update flow…",started:"The flexible update flow has started. You can keep using JestBox while it downloads.",finished:"Update installation has been completed.",unsupported:"App updates are available in the Android app distributed through RuStore.",failed:"Could not check for updates right now. Please try again.",startFailed:"RuStore could not start the update. Please try again.",finishFailed:"The update could not be completed. Please try again."},
"es-PE":{title:"Actualizaciones",description:"Comprueba si hay actualizaciones en RuStore cuando tú quieras. El proceso es flexible y requiere tu confirmación.",check:"Buscar actualizaciones",install:"Instalar actualización",complete:"Finalizar actualización",checking:"Buscando actualizaciones en RuStore…",available:"Hay una actualización disponible. Elige Instalar actualización para continuar.",current:"JestBox está actualizado.",downloaded:"La actualización se descargó. Elige Finalizar actualización para aplicarla.",downloading:"La descarga de la actualización está en curso. Puedes seguir usando JestBox y volver a comprobar cuando termine.",cancelled:"Has decidido no iniciar la actualización. Puedes volver a comprobar cuando quieras.",starting:"Abriendo el proceso de actualización de RuStore…",started:"El proceso flexible ha comenzado. Puedes seguir usando JestBox mientras se descarga.",finished:"La instalación de la actualización ha finalizado.",unsupported:"Las actualizaciones están disponibles en la aplicación Android distribuida por RuStore.",failed:"No se pudieron buscar actualizaciones. Inténtalo de nuevo.",startFailed:"RuStore no pudo iniciar la actualización. Inténtalo de nuevo.",finishFailed:"No se pudo completar la actualización. Inténtalo de nuevo."},
"ru-RU":{title:"Обновления приложения",description:"Проверяйте обновления в RuStore по своему желанию. Установка выполняется в гибком режиме и требует подтверждения.",check:"Проверить обновления",install:"Установить обновление",complete:"Завершить обновление",checking:"Проверяем наличие обновлений в RuStore…",available:"Доступно обновление. Нажмите «Установить обновление», чтобы продолжить.",current:"JestBox обновлён до последней версии.",downloaded:"Обновление загружено. Нажмите «Завершить обновление», чтобы установить его.",downloading:"Загрузка обновления выполняется. Вы можете продолжать пользоваться JestBox и проверить статус после завершения загрузки.",cancelled:"Вы решили не начинать обновление. Вы можете проверить его позже.",starting:"Открываем процесс обновления RuStore…",started:"Гибкий процесс обновления запущен. Вы можете пользоваться JestBox во время загрузки.",finished:"Установка обновления завершена.",unsupported:"Обновления доступны в Android-приложении, распространяемом через RuStore.",failed:"Не удалось проверить обновления. Попробуйте ещё раз.",startFailed:"RuStore не удалось запустить обновление. Попробуйте ещё раз.",finishFailed:"Не удалось завершить обновление. Попробуйте ещё раз."},
"es-ES":{title:"Actualizaciones",description:"Comprueba si hay actualizaciones en RuStore cuando quieras. La actualización es flexible y requiere tu confirmación.",check:"Buscar actualizaciones",install:"Instalar actualización",complete:"Finalizar actualización",checking:"Buscando actualizaciones en RuStore…",available:"Hay una actualización disponible. Elige Instalar actualización para continuar.",current:"JestBox está actualizado.",downloaded:"La actualización se ha descargado. Elige Finalizar actualización para aplicarla.",downloading:"La descarga de la actualización está en curso. Puedes seguir usando JestBox y volver a comprobar cuando termine.",cancelled:"Has decidido no iniciar la actualización. Puedes volver a comprobar cuando quieras.",starting:"Abriendo el proceso de actualización de RuStore…",started:"El proceso flexible ha comenzado. Puedes seguir usando JestBox mientras se descarga.",finished:"La instalación de la actualización ha finalizado.",unsupported:"Las actualizaciones están disponibles en la aplicación Android distribuida por RuStore.",failed:"No se pudieron buscar actualizaciones. Inténtalo de nuevo.",startFailed:"RuStore no pudo iniciar la actualización. Inténtalo de nuevo.",finishFailed:"No se pudo completar la actualización. Inténtalo de nuevo."},
"en-IN":{title:"App updates",description:"Check RuStore for updates whenever you choose. Updates use a flexible flow that asks for your confirmation.",check:"Check for updates",install:"Install update",complete:"Finish update",checking:"Checking RuStore for updates…",available:"An update is available. Select Install update to continue.",current:"JestBox is up to date.",downloaded:"The update has downloaded. Select Finish update to apply it.",downloading:"The update is downloading. Keep using JestBox and check again when the download finishes.",cancelled:"You chose not to start the update. You can check again whenever you like.",starting:"Opening RuStore's update flow…",started:"The flexible update flow has started. Keep using JestBox while it downloads.",finished:"The update installation is complete.",unsupported:"App updates are available in the Android app distributed through RuStore.",failed:"Could not check for updates. Please try again.",startFailed:"RuStore could not start the update. Please try again.",finishFailed:"The update could not be completed. Please try again."},
"hi-IN":{title:"ऐप अपडेट",description:"जब चाहें RuStore में अपडेट जाँचें। अपडेट प्रक्रिया FLEXIBLE है और आपकी पुष्टि के बाद ही आगे बढ़ती है।",check:"अपडेट जाँचें",install:"अपडेट इंस्टॉल करें",complete:"अपडेट पूरा करें",checking:"RuStore में अपडेट जाँचा जा रहा है…",available:"अपडेट उपलब्ध है। आगे बढ़ने के लिए अपडेट इंस्टॉल करें चुनें।",current:"JestBox नवीनतम संस्करण पर है।",downloaded:"अपडेट डाउनलोड हो गया है। इसे लागू करने के लिए अपडेट पूरा करें चुनें।",downloading:"अपडेट डाउनलोड हो रहा है। JestBox का उपयोग जारी रखें और डाउनलोड पूरा होने पर फिर जाँचें।",cancelled:"आपने अपडेट शुरू नहीं करने का विकल्प चुना है। जब चाहें फिर जाँच सकते हैं।",starting:"RuStore अपडेट प्रक्रिया खोली जा रही है…",started:"FLEXIBLE अपडेट प्रक्रिया शुरू हो गई है। डाउनलोड के दौरान JestBox का उपयोग जारी रख सकते हैं।",finished:"अपडेट इंस्टॉलेशन पूरा हो गया।",unsupported:"ऐप अपडेट RuStore से वितरित Android ऐप में उपलब्ध हैं।",failed:"अपडेट जाँचे नहीं जा सके। कृपया फिर कोशिश करें।",startFailed:"RuStore अपडेट शुरू नहीं कर सका। कृपया फिर कोशिश करें।",finishFailed:"अपडेट पूरा नहीं हो सका। कृपया फिर कोशिश करें।"},
"ur-IN":{title:"ایپ اپ ڈیٹس",description:"جب آپ چاہیں RuStore میں اپ ڈیٹس چیک کریں۔ اپ ڈیٹ کا FLEXIBLE طریقہ آپ کی تصدیق کے بعد آگے بڑھتا ہے۔",check:"اپ ڈیٹس چیک کریں",install:"اپ ڈیٹ انسٹال کریں",complete:"اپ ڈیٹ مکمل کریں",checking:"RuStore میں اپ ڈیٹ چیک ہو رہا ہے…",available:"اپ ڈیٹ دستیاب ہے۔ آگے بڑھنے کے لیے اپ ڈیٹ انسٹال کریں منتخب کریں۔",current:"JestBox تازہ ترین ورژن پر ہے۔",downloaded:"اپ ڈیٹ ڈاؤن لوڈ ہو گئی ہے۔ اسے نافذ کرنے کے لیے اپ ڈیٹ مکمل کریں منتخب کریں۔",downloading:"اپ ڈیٹ ڈاؤن لوڈ ہو رہی ہے۔ JestBox استعمال کرتے رہیں اور ڈاؤن لوڈ مکمل ہونے پر دوبارہ چیک کریں۔",cancelled:"آپ نے اپ ڈیٹ شروع نہ کرنے کا انتخاب کیا ہے۔ جب چاہیں دوبارہ چیک کر سکتے ہیں۔",starting:"RuStore اپ ڈیٹ کا عمل کھولا جا رہا ہے…",started:"FLEXIBLE اپ ڈیٹ شروع ہو گئی ہے۔ ڈاؤن لوڈ کے دوران JestBox استعمال کر سکتے ہیں۔",finished:"اپ ڈیٹ کی تنصیب مکمل ہو گئی۔",unsupported:"ایپ اپ ڈیٹس RuStore سے تقسیم ہونے والی Android ایپ میں دستیاب ہیں۔",failed:"اپ ڈیٹس چیک نہیں ہو سکیں۔ دوبارہ کوشش کریں۔",startFailed:"RuStore اپ ڈیٹ شروع نہیں کر سکا۔ دوبارہ کوشش کریں۔",finishFailed:"اپ ڈیٹ مکمل نہیں ہو سکی۔ دوبارہ کوشش کریں۔"},
"ur-PK":{title:"ایپ اپ ڈیٹس",description:"جب چاہیں RuStore میں اپ ڈیٹس چیک کریں۔ FLEXIBLE اپ ڈیٹ آپ کی تصدیق کے بعد ہی آگے بڑھتی ہے۔",check:"اپ ڈیٹس چیک کریں",install:"اپ ڈیٹ انسٹال کریں",complete:"اپ ڈیٹ مکمل کریں",checking:"RuStore میں اپ ڈیٹ چیک ہو رہا ہے…",available:"اپ ڈیٹ دستیاب ہے۔ آگے بڑھنے کے لیے اپ ڈیٹ انسٹال کریں منتخب کریں۔",current:"JestBox تازہ ترین ورژن پر ہے۔",downloaded:"اپ ڈیٹ ڈاؤن لوڈ ہو گئی ہے۔ اسے نافذ کرنے کے لیے اپ ڈیٹ مکمل کریں منتخب کریں۔",downloading:"اپ ڈیٹ ڈاؤن لوڈ ہو رہی ہے۔ JestBox استعمال کرتے رہیں اور ڈاؤن لوڈ مکمل ہونے پر دوبارہ چیک کریں۔",cancelled:"آپ نے اپ ڈیٹ شروع نہ کرنے کا انتخاب کیا ہے۔ جب چاہیں دوبارہ چیک کر سکتے ہیں۔",starting:"RuStore اپ ڈیٹ کا عمل کھولا جا رہا ہے…",started:"FLEXIBLE اپ ڈیٹ شروع ہو گئی ہے۔ ڈاؤن لوڈ کے دوران JestBox استعمال کرتے رہیں۔",finished:"اپ ڈیٹ کی تنصیب مکمل ہو گئی۔",unsupported:"ایپ اپ ڈیٹس RuStore سے تقسیم ہونے والی Android ایپ میں دستیاب ہیں۔",failed:"اپ ڈیٹس چیک نہیں ہو سکیں۔ دوبارہ کوشش کریں۔",startFailed:"RuStore اپ ڈیٹ شروع نہیں کر سکا۔ دوبارہ کوشش کریں۔",finishFailed:"اپ ڈیٹ مکمل نہیں ہو سکی۔ دوبارہ کوشش کریں۔"}
};
function applyAppUpdateLocale(){
 const x=APP_UPDATE_UI[locale]||APP_UPDATE_UI["en-US"];
 const section=$("#app-update-section");
 section.hidden=!window.JestBoxNativeAppUpdate;
 $("#app-update-title").textContent=x.title;
 $("#app-update-description").textContent=x.description;
 $("#app-update-check-button").textContent=x.check;
 $("#app-update-install-button").textContent=x.install;
 $("#app-update-complete-button").textContent=x.complete;
 if(!window.JestBoxNativeAppUpdate)$("#app-update-status").textContent=x.unsupported;
}
async function checkAppUpdate(){
 const plugin=window.JestBoxNativeAppUpdate, x=APP_UPDATE_UI[locale]||APP_UPDATE_UI["en-US"];
 const status=$("#app-update-status"), check=$("#app-update-check-button"), install=$("#app-update-install-button"), complete=$("#app-update-complete-button");
 if(!plugin){status.textContent=x.unsupported;return}
 check.disabled=true;install.hidden=true;complete.hidden=true;status.textContent=x.checking;
 try{
  const result=await plugin.checkForUpdate();
  if(result.checkFailed){status.textContent=x.failed;return}
  const installStatus=String(result.installStatus||"").toUpperCase();
  if(installStatus.includes("DOWNLOADED")){status.textContent=x.downloaded;complete.hidden=false}
  else if(installStatus.includes("DOWNLOADING")||installStatus.includes("PENDING")||String(result.updateAvailability||"").toUpperCase().includes("DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS")){status.textContent=x.downloading}
  else if(installStatus.includes("FAILED")){status.textContent=x.failed}
  else if(result.available){status.textContent=x.available;install.hidden=false}
  else status.textContent=x.current;
 }catch{status.textContent=x.failed}
 finally{check.disabled=false}
}
$("#app-update-check-button").addEventListener("click",checkAppUpdate);
$("#app-update-install-button").addEventListener("click",async()=>{
 const plugin=window.JestBoxNativeAppUpdate,x=APP_UPDATE_UI[locale]||APP_UPDATE_UI["en-US"];
 const status=$("#app-update-status"),button=$("#app-update-install-button");
 if(!plugin){status.textContent=x.unsupported;return}
 button.disabled=true;status.textContent=x.starting;
 try{const result=await plugin.startFlexibleUpdate();status.textContent=result.started?x.started:Number(result.resultCode)===0?x.cancelled:x.startFailed;if(result.started)button.hidden=true}
 catch{status.textContent=x.startFailed}
 finally{button.disabled=false}
});
$("#app-update-complete-button").addEventListener("click",async()=>{
 const plugin=window.JestBoxNativeAppUpdate,x=APP_UPDATE_UI[locale]||APP_UPDATE_UI["en-US"];
 const status=$("#app-update-status"),button=$("#app-update-complete-button");
 if(!plugin){status.textContent=x.unsupported;return}
 button.disabled=true;
 try{const result=await plugin.completeFlexibleUpdate();status.textContent=result.completed?x.finished:x.finishFailed;if(result.completed)button.hidden=true}
 catch{status.textContent=x.finishFailed}
 finally{button.disabled=false}
});

function applyPushLocale(){
 const x=PUSH_UI[locale]||PUSH_UI["en-US"];
 $("#push-notifications-title").textContent=x.title;
 $("#push-notifications-description").textContent=x.description;
 $("#push-enable-button").textContent=x.enable;
 $("#push-disable-button").textContent=x.disable;
}
async function refreshPushStatus(){
 const plugin=window.JestBoxNativePush;
 const status=$("#push-notifications-status");
 const button=$("#push-enable-button");
 const disableButton=$("#push-disable-button");
 if(!plugin){status.textContent=PUSH_UI[locale]?.unavailable||PUSH_UI["en-US"].unavailable;button.disabled=true;disableButton.hidden=true;return}
 button.disabled=false;
 try{
  const result=await plugin.getNotificationPermissionStatus();
  const x=PUSH_UI[locale]||PUSH_UI["en-US"];
  if(result.granted){status.textContent=result.initialized?x.enabled:x.pending;button.disabled=true;disableButton.hidden=false}
  else if(result.initialized){status.textContent=x.permissionRevoked;button.disabled=true;disableButton.hidden=false;}
  else {status.textContent="";button.disabled=false;disableButton.hidden=true;}
 }catch{status.textContent=PUSH_UI[locale]?.unavailable||PUSH_UI["en-US"].unavailable}
}
$("#push-enable-button").addEventListener("click",async()=>{
 const plugin=window.JestBoxNativePush;
 const status=$("#push-notifications-status");
 const button=$("#push-enable-button");
 const x=PUSH_UI[locale]||PUSH_UI["en-US"];
 if(!plugin){status.textContent=x.unavailable;return}
 button.disabled=true;
 try{
  const result=await plugin.requestNotificationPermission();
  status.textContent=result.granted?x.pending:x.denied;
  if(result.granted)$("#push-disable-button").hidden=false;
  if(!result.granted)button.disabled=false;
 }catch{status.textContent=x.denied;button.disabled=false}
});
$("#push-disable-button").addEventListener("click",async()=>{
 const plugin=window.JestBoxNativePush;
 const status=$("#push-notifications-status");
 const enableButton=$("#push-enable-button");
 const disableButton=$("#push-disable-button");
 const x=PUSH_UI[locale]||PUSH_UI["en-US"];
 if(!plugin){status.textContent=x.unavailable;return}
 disableButton.disabled=true;
 try{
  const result=await plugin.disableNotifications();
  if(result.disabled){status.textContent=x.disabled;enableButton.disabled=false;disableButton.hidden=true;}
  else status.textContent=x.denied;
 }catch{status.textContent=x.disableFailed;enableButton.disabled=true;disableButton.hidden=false;}
 disableButton.disabled=false;
});
function applyLocale(){const x=t();document.documentElement.lang=locale;document.documentElement.dir=(locale==="ur-IN"||locale==="ur-PK")?"rtl":"ltr";document.title="JestBox — "+x.headline;document.querySelector('meta[name="description"]').content=x.description;for(const [id,k] of [["#locale-eyebrow","localeEyebrow"],["#locale-heading","localeHeading"],["#locale-label","localeLabel"],["#locale-help","localeHelp"],["#another-label","another"],["#copy-label","copy"],["#share-label","share"],["#privacy-link","privacy"],["#accessibility-link","access"],["#footer-line","footer"],["#launch-tagline","launch"],["#launch-hint","skip"],["#settings-title","settings"],["#accessibility-title","a11y"],["#large-text-label","large"],["#high-contrast-label","contrast"],["#reduce-motion-label","motion"],["#underline-links-label","underline"],["#larger-targets-label","targets"],["#line-spacing-label","spacing"],["#focus-outline-label","focus"],["#themes-title","themesTitle"],["#themes-hint","themesHint"],["#settings-note","note"],["#share-title","shareTitle"],["#native-share-button","native"],["#share-copy-button","shareCopy"]]){if((id==="#launch-tagline"||id==="#launch-hint")&&!$(id))continue;$(id).textContent=x[k]}$("#category-label").textContent=x.category;$("#category-search").value=x.cats[0];$("#locale-search").value=localeDisplay(locale);renderCategoryOptions("");closeCombo($("#category-search"),$("#category-options"));closeCombo($("#locale-search"),$("#locale-options"));localizeThemes();$("#large-text-value").textContent=prefs.textScale+"%";const settingsLabel=t().settings;$("#settings-button").setAttribute("aria-label",settingsLabel);$("#settings-button").title=settingsLabel;$("#launch-screen")?.setAttribute("aria-label",t().welcome);$("#theme-options").setAttribute("aria-label",t().themesAria);$("#joke-heading").textContent=x.loading;$("#wcag-mark-link").title=x.wcagTitle;$("#wcag-mark-image").alt=x.wcagAlt;$("#privacy-link").href="legal/privacy-"+locale+".html";$("#accessibility-link").href="legal/accessibility-"+locale+".html";document.querySelectorAll(".close-dialog").forEach(b=>b.setAttribute("aria-label",x.close));$("#home-link").setAttribute("aria-label","JestBox");$(".skip-link").textContent=x.skipMain;applyPushLocale();applyAppUpdateLocale();show()}
$("#locale-search").addEventListener("focus",()=>renderLocaleOptions($("#locale-search").value===localeDisplay(locale)?"":$("#locale-search").value));$("#locale-search").addEventListener("click",()=>renderLocaleOptions($("#locale-search").value===localeDisplay(locale)?"":$("#locale-search").value));
$("#locale-search").addEventListener("input",e=>renderLocaleOptions(e.target.value));
$("#locale-search").addEventListener("keydown",e=>{if(e.key==="Escape")closeCombo($("#locale-search"),$("#locale-options"));if(e.key==="ArrowDown"){e.preventDefault();$("#locale-options").querySelector("button")?.focus()}if(e.key==="Enter"){e.preventDefault();const v=e.target.value.toLocaleLowerCase();const match=LOCALES.find(x=>x.code.toLocaleLowerCase()===v||x.label.toLocaleLowerCase()===v);if(match)selectLocale(match.code);else $("#locale-options").querySelector("button")?.click()}});
$("#category-search").addEventListener("focus",()=>renderCategoryOptions($("#category-search").value===t().cats[CATS.indexOf(cat())]?"":$("#category-search").value));$("#category-search").addEventListener("click",()=>renderCategoryOptions($("#category-search").value===t().cats[CATS.indexOf(cat())]?"":$("#category-search").value));
$("#category-search").addEventListener("input",e=>renderCategoryOptions(e.target.value));
$("#category-search").addEventListener("keydown",e=>{if(e.key==="Escape")closeCombo($("#category-search"),$("#category-options"));if(e.key==="ArrowDown"){e.preventDefault();$("#category-options").querySelector("button")?.focus()}if(e.key==="Enter"){e.preventDefault();const v=e.target.value.toLocaleLowerCase();const i=t().cats.findIndex(x=>x.toLocaleLowerCase()===v);if(i>=0)selectCategory(i);else $("#category-options").querySelector("button")?.click()}});
document.addEventListener("click",e=>{if(!$("#locale-search").parentElement.contains(e.target))closeCombo($("#locale-search"),$("#locale-options"));if(!$("#category-search").parentElement.contains(e.target))closeCombo($("#category-search"),$("#category-options"))});
function bindListboxKeys(menu,input){menu.addEventListener("keydown",e=>{const items=[...menu.querySelectorAll("button")],index=items.indexOf(document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();items[Math.min(index+1,items.length-1)]?.focus()}else if(e.key==="ArrowUp"){e.preventDefault();if(index<=0)input.focus();else items[index-1]?.focus()}else if(e.key==="Home"){e.preventDefault();items[0]?.focus()}else if(e.key==="End"){e.preventDefault();items.at(-1)?.focus()}else if(e.key==="Escape"){e.preventDefault();input.focus();closeCombo(input,menu)}})}
bindListboxKeys($("#locale-options"),$("#locale-search"));bindListboxKeys($("#category-options"),$("#category-search"));
$("#another-button").addEventListener("click",()=>show("random"));$("#copy-button").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(current[1]);$("#status").textContent=t().copied}catch{$("#status").textContent=t().copyFail}});
function open(id){const d=$("#"+id);if(d.showModal)d.showModal();else d.setAttribute("open","")}function close(id){const d=$("#"+id);if(d.close)d.close();else d.removeAttribute("open")}
$("#share-button").addEventListener("click",()=>{$("#share-preview").textContent=current?.[1]||"";$("#share-status").textContent="";open("share-dialog")});
$("#native-share-button").addEventListener("click",async()=>{try{const payload={title:t().jokeTitle,text:current[1],dialogTitle:t().shareTitle};if(window.JestBoxNativeShare?.share){await window.JestBoxNativeShare.share(payload)}else if(navigator.share){await navigator.share(payload)}else{throw Error("Native share unavailable")}$("#share-status").textContent=t().shared}catch(e){if(e.name!=="AbortError")$("#share-status").textContent=t().shareError}});
$("#share-copy-button").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(current[1]);$("#share-status").textContent=t().copied}catch{$("#share-status").textContent=t().copyFail}});
$("#settings-button").addEventListener("click",()=>open("settings-dialog"));document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>close(b.dataset.close)));
function setTheme(i,save=true){themeId=i;const a=THEMES[i];["page","surface","text","muted","border","accent"].forEach((k,n)=>document.documentElement.style.setProperty("--"+k,a[n+1]));document.documentElement.style.setProperty("--accent-ink",i===8?"#fff":i===9?"#000":"#061a1b");document.querySelectorAll(".theme-choice").forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));if(save){prefs.theme=i;savePrefs()}}
THEMES.forEach((a,i)=>{const b=document.createElement("button");b.className="theme-choice";b.type="button";b.textContent=THEME_NAMES[locale][i];b.style.background=a[6];b.style.color=i===8?"#fff":i===9?"#000":"#061a1b";b.style.borderColor=a[5];b.setAttribute("aria-label",THEME_NAMES[locale][i]);b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>setTheme(i));$("#theme-options").append(b)});
function applyPrefs(){document.documentElement.style.fontSize=prefs.textScale+"%";$("#large-text").value=String(prefs.textScale);$("#large-text-value").textContent=prefs.textScale+"%";for(const [id,key,cls] of [["high-contrast","extraContrast","high-contrast"],["reduce-motion","reduceMotion","reduce-motion"],["underline-links","underlineLinks","underline-links"],["larger-targets","largerTargets","larger-targets"],["line-spacing","lineSpacing","more-line-spacing"],["focus-outline","focusOutline","enhanced-focus"]]){$("#"+id).checked=Boolean(prefs[key]);document.body.classList.toggle(cls,Boolean(prefs[key]))}setTheme(prefs.theme,false)}
$("#large-text").addEventListener("input",e=>{prefs.textScale=Number(e.target.value);document.documentElement.style.fontSize=prefs.textScale+"%";$("#large-text-value").textContent=prefs.textScale+"%";savePrefs()});
for(const [id,key,cls] of [["high-contrast","extraContrast","high-contrast"],["reduce-motion","reduceMotion","reduce-motion"],["underline-links","underlineLinks","underline-links"],["larger-targets","largerTargets","larger-targets"],["line-spacing","lineSpacing","more-line-spacing"],["focus-outline","focusOutline","enhanced-focus"]])$("#"+id).addEventListener("change",e=>{prefs[key]=e.target.checked;document.body.classList.toggle(cls,e.target.checked);savePrefs()});
let timer;function dismiss(){const s=$("#launch-screen");if(!s||s.classList.contains("dismissed"))return;clearTimeout(timer);s.classList.add("dismissed");setTimeout(()=>s.remove(),260)}$("#launch-screen").addEventListener("click",dismiss);$("#launch-screen").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();dismiss()}});timer=setTimeout(dismiss,5000);
applyPrefs();applyLocale();refreshPushStatus();