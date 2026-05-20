export type Locale = "kz" | "ru" | "en";

export const translations: Record<string, Record<Locale, string>> = {
  // Navbar
  "nav.home": {
    kz: "Басты бет",
    ru: "Главная",
    en: "Home",
  },
  "nav.lab": {
    kz: "Зертхана",
    ru: "Лаборатория",
    en: "Laboratory",
  },
  "nav.inclusive": {
    kz: "Инклюзивті білім",
    ru: "Инклюзивное образование",
    en: "Inclusive Education",
  },
  "nav.about": {
    kz: "Жоба туралы",
    ru: "О проекте",
    en: "About Project",
  },
  "nav.close": {
    kz: "Жабу",
    ru: "Закрыть",
    en: "Close",
  },
  "nav.menu": {
    kz: "Мәзір",
    ru: "Меню",
    en: "Menu",
  },

  // Accessibility Panel
  "acc.toggle": {
    kz: "Қолжетімділік параметрлері",
    ru: "Параметры доступности",
    en: "Accessibility Settings",
  },
  "acc.close": {
    kz: "Қолжетімділік панелін жабу",
    ru: "Закрыть панель доступности",
    en: "Close accessibility panel",
  },
  "acc.title": {
    kz: "Қолжетімділік",
    ru: "Доступность",
    en: "Accessibility",
  },
  "acc.subtitle": {
    kz: "Параметрлерді реттеу",
    ru: "Настройка параметров",
    en: "Adjust Settings",
  },
  "acc.reset": {
    kz: "Қалпына келтіру",
    ru: "Сбросить настройки",
    en: "Reset",
  },
  "acc.font.title": {
    kz: "Шрифт өлшемі",
    ru: "Размер шрифта",
    en: "Font Size",
  },
  "acc.font.decrease": {
    kz: "Шрифтті кішірейту",
    ru: "Уменьшить шрифт",
    en: "Decrease Font Size",
  },
  "acc.font.increase": {
    kz: "Шрифтті үлкейту",
    ru: "Увеличить шрифт",
    en: "Increase Font Size",
  },
  "acc.font.reset": {
    kz: "Шрифтті қалпына келтіру",
    ru: "Сбросить размер шрифта",
    en: "Reset Font Size",
  },
  "acc.color.title": {
    kz: "Түс режимі",
    ru: "Цветовой режим",
    en: "Color Mode",
  },
  "acc.color.normal": {
    kz: "Қалыпты",
    ru: "Обычный",
    en: "Normal",
  },
  "acc.color.normal.desc": {
    kz: "Стандартты түстер",
    ru: "Стандартные цвета",
    en: "Standard colors",
  },
  "acc.color.grayscale": {
    kz: "Ақ-қара",
    ru: "Черно-белый",
    en: "Grayscale",
  },
  "acc.color.grayscale.desc": {
    kz: "Түссіз режим",
    ru: "Режим без цвета",
    en: "Grayscale mode",
  },
  "acc.color.protanopia": {
    kz: "Протанопия",
    ru: "Протанопия",
    en: "Protanopia",
  },
  "acc.color.protanopia.desc": {
    kz: "Қызыл түсті ажыратпау",
    ru: "Слабость красного цвета",
    en: "Red-green color blindness (red weak)",
  },
  "acc.color.deuteranopia": {
    kz: "Дейтеранопия",
    ru: "Дейтеранопия",
    en: "Deuteranopia",
  },
  "acc.color.deuteranopia.desc": {
    kz: "Жасыл түсті ажыратпау",
    ru: "Слабость зеленого цвета",
    en: "Red-green color blindness (green weak)",
  },
  "acc.color.tritanopia": {
    kz: "Тританопия",
    ru: "Тританопия",
    en: "Tritanopia",
  },
  "acc.color.tritanopia.desc": {
    kz: "Көк түсті ажыратпау",
    ru: "Слабость синего цвета",
    en: "Blue-yellow color blindness",
  },
  "acc.contrast.title": {
    kz: "Контраст",
    ru: "Контраст",
    en: "Contrast",
  },
  "acc.contrast.normal": {
    kz: "Қалыпты",
    ru: "Обычный",
    en: "Normal",
  },
  "acc.contrast.high": {
    kz: "Жоғары",
    ru: "Высокий",
    en: "High",
  },
  "acc.contrast.inverted": {
    kz: "Инверсия",
    ru: "Инверсия",
    en: "Inversion",
  },

  // Hero Section
  "hero.badge": {
    kz: "Виртуалды ғылыми зертхана",
    ru: "Виртуальная научная лаборатория",
    en: "Virtual Scientific Laboratory",
  },
  "hero.title": {
    kz: "Биология әлемін сезіну және зерттеу",
    ru: "Почувствуйте и исследуйте мир биологии",
    en: "Feel and Explore the World of Biology",
  },
  "hero.subtitle": {
    kz: "Көру, есту және сезіну арқылы білім алуға арналған интерактивті 3D зертхана платформасы. Инклюзивті білім беруге бейімделген.",
    ru: "Интерактивная 3D-платформа для изучения биологии посредством зрения, слуха и осязания. Адаптирована для инклюзивного образования.",
    en: "Interactive 3D laboratory platform for learning biology through sight, hearing, and touch. Adapted for inclusive education.",
  },
  "hero.btn.lab": {
    kz: "Зертханаға өту",
    ru: "Перейти в лабораторию",
    en: "Go to Laboratory",
  },
  "hero.btn.more": {
    kz: "Толығырақ",
    ru: "Подробнее",
    en: "Learn More",
  },
  "hero.sense.1.title": {
    kz: "Көру",
    ru: "Зрение",
    en: "Sight",
  },
  "hero.sense.1.desc": {
    kz: "Интерактивті 3D модельдер мен көрнекі құралдар арқылы танымдық қабілетті арттыру.",
    ru: "Повышение познавательных способностей с помощью интерактивных 3D-моделей и наглядных средств.",
    en: "Enhancing cognitive abilities through interactive 3D models and visual aids.",
  },
  "hero.sense.2.title": {
    kz: "Есту",
    ru: "Слух",
    en: "Hearing",
  },
  "hero.sense.2.desc": {
    kz: "Мәтінді дыбысқа айналдыру және аудио-нұсқаулықтар арқылы ақпаратты тиімді қабылдау.",
    ru: "Эффективное восприятие информации с помощью озвучивания текста и аудиоинструкций.",
    en: "Effective perception of information through text-to-speech and audio guides.",
  },
  "hero.sense.3.title": {
    kz: "Сезіну",
    ru: "Осязание",
    en: "Touch",
  },
  "hero.sense.3.desc": {
    kz: "Интерактивті ойындар мен Drag & Drop тапсырмалары арқылы моторлық дағдыларды дамыту.",
    ru: "Развитие моторных навыков с помощью интерактивных игр и заданий Drag & Drop.",
    en: "Developing motor skills through interactive games and Drag & Drop tasks.",
  },
  "hero.sense.4.title": {
    kz: "Барлығына ортақ",
    ru: "Доступно всем",
    en: "Accessible to Everyone",
  },
  "hero.sense.4.desc": {
    kz: "Арнайы қажеттіліктері бар оқушыларға арналған бейімделген интерфейс және сүзгілер.",
    ru: "Адаптированный интерфейс и фильтры для учащихся с особыми потребностями.",
    en: "Adapted interface and filters for students with special needs.",
  },

  // Features Section
  "feat.badge": {
    kz: "Мүмкіндіктер",
    ru: "Возможности",
    en: "Features",
  },
  "feat.title": {
    kz: "Неліктен SenseLab?",
    ru: "Почему SenseLab?",
    en: "Why SenseLab?",
  },
  "feat.subtitle": {
    kz: "Мультисенсорлық оқытуға негізделген виртуалды зертхана оқушылардың когнитивті белсенділігін арттырады.",
    ru: "Виртуальная лаборатория на основе мультисенсорного обучения повышает когнитивную активность учащихся.",
    en: "Virtual laboratory based on multisensory learning increases students' cognitive activity.",
  },
  "feat.btn.inclusive": {
    kz: "Инклюзивті білім",
    ru: "Инклюзивное образование",
    en: "Inclusive Education",
  },
  "feat.1.title": {
    kz: "Интерактивті 3D модельдер",
    ru: "Интерактивные 3D-модели",
    en: "Interactive 3D Models",
  },
  "feat.1.desc": {
    kz: "Жасуша, жүрек, фотосинтез, ДНҚ - барлық биологиялық құрылымдарды 3D форматта айналдырып, үлкейтіп зерттеңіз.",
    ru: "Клетка, сердце, фотосинтез, ДНК - исследуйте все биологические структуры в 3D, вращая и увеличивая их.",
    en: "Cell, heart, photosynthesis, DNA - explore and rotate all biological structures in 3D with zooming.",
  },
  "feat.2.title": {
    kz: "Аудио түсіндірмелер",
    ru: "Аудиоразъяснения",
    en: "Audio Explanations",
  },
  "feat.2.desc": {
    kz: "Әр модуль анық, қазақ тіліндегі аудио түсіндірмелермен жабдықталған. Ойнату, кідірту, дыбыс деңгейін реттеу мүмкіндігі.",
    ru: "Каждый модуль снабжен четкими аудиоразъяснениями. Возможность воспроизведения, паузы и регулировки звука.",
    en: "Each module is equipped with clear audio explanations. Play, pause, and volume adjustment options.",
  },
  "feat.3.title": {
    kz: "Интерактивті тапсырмалар",
    ru: "Интерактивные задания",
    en: "Interactive Tasks",
  },
  "feat.3.desc": {
    kz: "Drag-and-drop тапсырмалар, жасуша бөліктерін сәйкестендіру, тесттер мен жылдам кері байланыс.",
    ru: "Задания Drag-and-drop, сопоставление частей клетки, тесты и быстрая обратная связь.",
    en: "Drag-and-drop tasks, cell parts matching, quizzes, and instant feedback.",
  },
  "feat.4.title": {
    kz: "Инклюзивті дизайн",
    ru: "Инклюзивный дизайн",
    en: "Inclusive Design",
  },
  "feat.4.desc": {
    kz: "Көру, есту және когнитивті ерекшеліктері бар оқушыларға бейімделген қолжетімді интерфейс.",
    ru: "Доступный интерфейс, адаптированный для учащихся с особенностями зрения, слуха и когнитивной сферы.",
    en: "Accessible interface adapted for students with visual, auditory, and cognitive characteristics.",
  },
  "feat.5.title": {
    kz: "Нейропедагогикалық тәсіл",
    ru: "Нейропедагогический подход",
    en: "Neuropedagogical Approach",
  },
  "feat.5.desc": {
    kz: "Сенсорлық-когнитивті оқыту механизмдеріне негізделген әдістеме. Ми мен сезім мүшелерінің байланысын пайдалану.",
    ru: "Методика на основе сенсорно-когнитивных механизмов обучения. Использование связи между мозгом и органами чувств.",
    en: "Methodology based on sensory-cognitive learning mechanisms. Utilizing the brain-senses connection.",
  },
  "feat.6.title": {
    kz: "Мұғалімдерге қолдау",
    ru: "Поддержка учителей",
    en: "Teacher Support",
  },
  "feat.6.desc": {
    kz: "Оқушылардың жеке прогресін бақылау, нәтижелерді талдау және бағалау мүмкіндігі.",
    ru: "Возможность отслеживать индивидуальный прогресс учащихся, анализировать и оценивать результаты.",
    en: "Ability to monitor individual student progress, analyze results, and perform assessments.",
  },

  // Lab Preview Section
  "lab.preview.badge": {
    kz: "Виртуалды зертхана",
    ru: "Виртуальная лаборатория",
    en: "Virtual Laboratory",
  },
  "lab.preview.title": {
    kz: "Зертхана модульдері",
    ru: "Модули лаборатории",
    en: "Laboratory Modules",
  },
  "lab.preview.subtitle": {
    kz: "Әр тақырыпта 3D модель, аудио түсіндірме және интерактивті тапсырмалар бар. Өзіңізге қызықты тақырыпты таңдаңыз.",
    ru: "Каждая тема содержит 3D-модель, аудиоразъяснение и интерактивные задания. Выберите интересующую вас тему.",
    en: "Each topic contains a 3D model, audio explanation, and interactive tasks. Select a topic of interest.",
  },
  "lab.preview.btn.all": {
    kz: "Барлық модульдерді көру",
    ru: "Посмотреть все модули",
    en: "View All Modules",
  },
  "lab.preview.tag.3d": {
    kz: "3D модель",
    ru: "3D-модель",
    en: "3D Model",
  },
  "lab.preview.tag.audio": {
    kz: "Аудио",
    ru: "Аудио",
    en: "Audio",
  },
  "lab.preview.tag.test": {
    kz: "Тест",
    ru: "Тест",
    en: "Quiz",
  },

  // Footer Section
  "footer.tagline": {
    kz: "Биологияны сезін",
    ru: "Почувствуй биологию",
    en: "Feel the Biology",
  },
  "footer.desc": {
    kz: "SenseLab - Инклюзивті виртуалды зертхана. Арнайы білім беру қажеттіліктері бар оқушыларға арналған.",
    ru: "SenseLab - Инклюзивная виртуальная лаборатория. Разработана для учащихся с особыми образовательными потребностями.",
    en: "SenseLab - Inclusive virtual laboratory. Designed for students with special educational needs.",
  },
  "footer.nav": {
    kz: "Футер навигация",
    ru: "Навигация в футере",
    en: "Footer Navigation",
  },

  // Contact Form
  "contact.success.title": {
    kz: "Рахмет!",
    ru: "Спасибо!",
    en: "Thank you!",
  },
  "contact.success.desc": {
    kz: "Хабарламаңыз жіберілді. Біз сізге жақын арада жауап береміз.",
    ru: "Ваше сообщение отправлено. Мы ответим вам в ближайшее время.",
    en: "Your message has been sent. We will get back to you soon.",
  },
  "contact.success.btn": {
    kz: "Жаңа хабарлама",
    ru: "Новое сообщение",
    en: "New Message",
  },
  "contact.label.name": {
    kz: "Аты-жөніңіз",
    ru: "Ваше имя",
    en: "Your Name",
  },
  "contact.placeholder.name": {
    kz: "Аты-жөніңізді жазыңыз",
    ru: "Введите ваше имя",
    en: "Enter your name",
  },
  "contact.label.email": {
    kz: "Электронды пошта",
    ru: "Электронная почта",
    en: "Email Address",
  },
  "contact.placeholder.email": {
    kz: "email@example.com",
    ru: "email@example.com",
    en: "email@example.com",
  },
  "contact.label.message": {
    kz: "Хабарлама",
    ru: "Сообщение",
    en: "Message",
  },
  "contact.placeholder.message": {
    kz: "Хабарламаңызды жазыңыз...",
    ru: "Введите ваше сообщение...",
    en: "Write your message...",
  },
  "contact.btn.submit": {
    kz: "Жіберу",
    ru: "Отправить",
    en: "Send",
  },

  // Lab Page Main
  "lab.page.title": {
    kz: "Виртуалды зертхана",
    ru: "Виртуальная лаборатория",
    en: "Virtual Laboratory",
  },
  "lab.page.subtitle": {
    kz: "Зерттеуді бастау үшін модульді таңдаңыз. Әр тақырып үшін интерактивті 3D визуализаторлар, аудиосипаттамалар және бағалау жүйелері қолжетімді.",
    ru: "Выберите модуль для начала исследования. Для каждой темы доступны интерактивные 3D-визуализаторы, аудиоописания и системы оценки.",
    en: "Select a module to start exploring. Interactive 3D visualizers, audio descriptions, and assessment systems are available for each topic.",
  },
  "lab.page.search": {
    kz: "Модульдерді іздеу...",
    ru: "Поиск модулей...",
    en: "Search modules...",
  },
  "lab.page.all": {
    kz: "Барлық модульдер",
    ru: "Все модули",
    en: "All Modules",
  },

  // Inclusive Education Page Additional
  "inc.badge": {
    kz: "Инклюзивті білім беру",
    ru: "Инклюзивное образование",
    en: "Inclusive Education",
  },
  "inc.title": {
    kz: "Әр оқушыға - өз тәсілі",
    ru: "Каждому ученику - свой подход",
    en: "Every Student - Own Approach",
  },
  "inc.subtitle": {
    kz: "SenseLab виртуалды зертханасы мультисенсорлық оқыту принципіне негізделген. Әр оқушының қабылдау ерекшелігіне бейімделген оқу ортасын ұсынады.",
    ru: "Виртуальная лаборатория SenseLab основана на принципе мультисенсорного обучения. Она предлагает среду, адаптированную к особенностям восприятия каждого ученика.",
    en: "SenseLab virtual laboratory is based on the principle of multisensory learning. It offers a learning environment adapted to the perception characteristics of each student.",
  },
  "inc.card.features": {
    kz: "SenseLab-тағы мүмкіндіктер",
    ru: "Возможности в SenseLab",
    en: "Features in SenseLab",
  },
  "inc.acc.badge": {
    kz: "Қолжетімділік",
    ru: "Доступность",
    en: "Accessibility",
  },
  "inc.acc.title": {
    kz: "Арнайы білім беру қажеттіліктеріне қолдау",
    ru: "Поддержка особых образовательных потребностей",
    en: "Support for Special Educational Needs",
  },
  "inc.acc.subtitle": {
    kz: "Көру, есту және когнитивті ерекшеліктері бар оқушылар үшін оңтайландырылған интерфейс.",
    ru: "Оптимизированный интерфейс для учащихся с особенностями зрения, слуха и когнитивной сферы.",
    en: "Interface optimized for students with visual, auditory, and cognitive characteristics.",
  },
  "inc.neuro.title": {
    kz: "Нейропедагогикалық негіз",
    ru: "Нейропедагогическая основа",
    en: "Neuropedagogical Basis",
  },
  "inc.neuro.desc": {
    kz: "SenseLab нейроғылым зерттеулеріне негізделген. Мультисенсорлық оқыту мидың бірнеше аймағын бір уақытта белсендіріп, ақпаратты ұзақ мерзімді жадта сақтауды 75%-ға арттырады. Визуалды, аудиторлық және кинестетикалық арналарды біріктіру - инклюзивті білім берудің ең тиімді тәсілі.",
    ru: "SenseLab основана на исследованиях в области нейронауки. Мультисенсорное обучение активирует несколько областей мозга одновременно, увеличивая удержание информации в долговременной памяти на 75%. Объединение визуальных, аудиальных и кинестетических каналов — наиболее эффективный подход в инклюзивном образовании.",
    en: "SenseLab is based on neuroscience research. Multisensory learning activates several areas of the brain simultaneously, increasing information retention in long-term memory by 75%. Combining visual, auditory, and kinesthetic channels is the most effective approach in inclusive education.",
  },
  "inc.neuro.btn": {
    kz: "Зертханаға кіру",
    ru: "Войти в лабораторию",
    en: "Enter Laboratory",
  },

  // About Page Additional
  "about.badge": {
    kz: "Жоба туралы",
    ru: "О проекте",
    en: "About Project",
  },
  "about.title": {
    kz: "SenseLab - Биологияны сезін",
    ru: "SenseLab - Почувствуй биологию",
    en: "SenseLab - Feel the Biology",
  },
  "about.desc1": {
    kz: "Ғылыми жоба биология пәнін оқытуда сенсорлық қабылдауға негізделген инновациялық цифрлық білім беру ортасын ұсынады. Жоба инклюзивті білім беру принциптеріне сүйенеді және оқушылардың когнитивті белсенділігін дамытуға бағытталған.",
    ru: "Научный проект предлагает инновационную цифровую образовательную среду, основанную на сенсорном восприятии при обучении биологии. Проект опирается на принципы инклюзивного образования и направлен на развитие когнитивной активности учащихся.",
    en: "The scientific project offers an innovative digital educational environment based on sensory perception in teaching biology. The project relies on the principles of inclusive education and is aimed at developing the cognitive activity of students.",
  },
  "about.desc2": {
    kz: "Биологияны тек оқу арқылы емес, көру, есту және өзара әрекеттесу арқылы оқыту — заманауи білім берудің ең тиімді тәсілі. SenseLab осы принципті іске асырады.",
    ru: "Обучение биологии не просто через чтение, а через зрение, слух и взаимодействие — самый эффективный подход в современном образовании. SenseLab реализует этот принцип.",
    en: "Teaching biology not just through reading, but through sight, hearing, and interaction is the most effective approach in modern education. SenseLab implements this principle.",
  },
  "about.contact.badge": {
    kz: "Байланыс",
    ru: "Контакты",
    en: "Contact",
  },
  "about.contact.title": {
    kz: "Бізбен байланысыңыз",
    ru: "Свяжитесь с нами",
    en: "Contact Us",
  },
  "about.contact.desc": {
    kz: "SenseLab жобасы туралы сұрақтарыңыз болса немесе ынтымақтастық ұсыныстарыңыз болса, бізге хабарласыңыз.",
    ru: "Если у вас есть вопросы о проекте SenseLab или предложения о сотрудничестве, пожалуйста, свяжитесь с нами.",
    en: "If you have questions about the SenseLab project or cooperation proposals, please contact us.",
  },
  "about.authors.title": {
    kz: "Жоба авторлары",
    ru: "Авторы проекта",
    en: "Project Authors",
  },
  "about.author1.role": {
    kz: "Оқушы",
    ru: "Ученик",
    en: "Student",
  },
  "about.author2.role": {
    kz: "Ғылыми жетекші",
    ru: "Научный руководитель",
    en: "Scientific Supervisor",
  },
  "about.form.title": {
    kz: "Хабарлама жіберу",
    ru: "Отправить сообщение",
    en: "Send Message",
  },
  "about.form.desc": {
    kz: "Сұрақтарыңызды немесе ұсыныстарыңызды қалдырыңыз",
    ru: "Оставьте свои вопросы или предложения",
    en: "Leave your questions or suggestions",
  },

  // Lab Topic Content UI
  "lab.content.back": {
    kz: "Зертхана",
    ru: "Лаборатория",
    en: "Laboratory",
  },
  "lab.content.tab.explore": {
    kz: "Зерттеу",
    ru: "Исследовать",
    en: "Explore",
  },
  "lab.content.tab.quiz": {
    kz: "Тест",
    ru: "Тест",
    en: "Quiz",
  },
  "lab.content.tab.quiz.questions": {
    kz: "сұрақ",
    ru: "вопросов",
    en: "questions",
  },
  "lab.content.model.error": {
    kz: "3D модель жүктелмеді. Бетті қайта жүктеп көріңіз.",
    ru: "3D-модель не загрузилась. Попробуйте перезагрузить страницу.",
    en: "3D model failed to load. Please reload the page.",
  },
  "lab.content.model.desc": {
    kz: "3D интерактивті модель",
    ru: "3D интерактивная модель",
    en: "3D Interactive Model",
  },
  "lab.content.parts.title": {
    kz: "Негізгі бөліктер — 3D модельдегі аннотацияларды басыңыз",
    ru: "Основные части — нажимайте на аннотации на 3D-модели",
    en: "Main Parts — Click annotations on the 3D model",
  },
  "lab.content.step": {
    kz: "Қадам",
    ru: "Шаг",
    en: "Step",
  },
  "lab.content.btn.prev": {
    kz: "Алдыңғы",
    ru: "Предыдущий",
    en: "Previous",
  },
  "lab.content.btn.next": {
    kz: "Келесі",
    ru: "Следующий",
    en: "Next",
  },
  "lab.content.fact.title": {
    kz: "Қызықты факт",
    ru: "Интересный факт",
    en: "Fun Fact",
  },
  "lab.content.restart": {
    kz: "Қайта бастау",
    ru: "Сбросить прогресс",
    en: "Reset Progress",
  },
  "lab.content.tab.ai": {
    kz: "AI Көмек",
    ru: "AI Помощник",
    en: "AI Tutor",
  },

  // Lab AI Chat
  "lab.ai.title": {
    kz: "SenseLab AI Көмекші",
    ru: "SenseLab AI Помощник",
    en: "SenseLab AI Tutor",
  },
  "lab.ai.subtitle": {
    kz: "«{topic}» тақырыбы бойынша сұрақтарыңызға жауап беремін",
    ru: "Отвечу на ваши вопросы по теме «{topic}»",
    en: "I'll answer your questions about \"{topic}\"",
  },
  "lab.ai.empty": {
    kz: "Сұрақ қойыңыз немесе төмендегі ұсыныстарды таңдаңыз",
    ru: "Задайте вопрос или выберите предложение ниже",
    en: "Ask a question or pick a suggestion below",
  },
  "lab.ai.placeholder": {
    kz: "Биология туралы сұрағыңызды жазыңыз...",
    ru: "Напишите вопрос по биологии...",
    en: "Type your biology question...",
  },
  "lab.ai.send": {
    kz: "Жіберу",
    ru: "Отправить",
    en: "Send",
  },
  "lab.ai.thinking": {
    kz: "Ойлануда...",
    ru: "Думаю...",
    en: "Thinking...",
  },
  "lab.ai.error": {
    kz: "Жауап алу мүмкін болмады. Қайта көріңіз.",
    ru: "Не удалось получить ответ. Попробуйте снова.",
    en: "Could not get a response. Please try again.",
  },
  "lab.ai.error.quota": {
    kz: "API лимиті аяқталды. Бір минут күтіп қайта көріңіз немесе Google AI Studio-да төлемді қосыңыз.",
    ru: "Исчерпан лимит API. Подождите минуту и попробуйте снова, или включите оплату в Google AI Studio.",
    en: "API quota exceeded. Wait a minute and try again, or enable billing in Google AI Studio.",
  },
  "lab.ai.suggest.1": {
    kz: "«{step}» деген не?",
    ru: "Что такое «{step}»?",
    en: "What is \"{step}\"?",
  },
  "lab.ai.suggest.2": {
    kz: "Бұл тақырыпты қарапайым тілмен түсіндір",
    ru: "Объясни эту тему простыми словами",
    en: "Explain this topic in simple terms",
  },
  "lab.ai.suggest.3": {
    kz: "Қызықты факт айтып бер",
    ru: "Расскажи интересный факт",
    en: "Tell me an interesting fact",
  },

  // Lab Quiz UI
  "quiz.finished": {
    kz: "Тест аяқталды!",
    ru: "Тест завершен!",
    en: "Quiz Finished!",
  },
  "quiz.result": {
    kz: "Сіздің нәтижеңіз:",
    ru: "Ваш результат:",
    en: "Your Result:",
  },
  "quiz.restart": {
    kz: "Қайта бастау",
    ru: "Начать заново",
    en: "Restart",
  },
  "quiz.feedback.great": {
    kz: "Керемет! Тақырыпты өте жақсы меңгердіңіз!",
    ru: "Отлично! Вы очень хорошо усвоили тему!",
    en: "Excellent! You have mastered this topic perfectly!",
  },
  "quiz.feedback.good": {
    kz: "Жақсы нәтиже! Бірақ тақырыпты қайта қарауға болады.",
    ru: "Хороший результат! Но тему можно повторить.",
    en: "Good result! But you can review the topic again.",
  },
  "quiz.feedback.poor": {
    kz: "Тақырыпты қайтадан зерттеп, тестті қайта тапсыруды ұсынамыз.",
    ru: "Рекомендуем изучить тему заново и пройти тест еще раз.",
    en: "We recommend studying the topic again and retaking the quiz.",
  },
  "quiz.question": {
    kz: "Сұрақ",
    ru: "Вопрос",
    en: "Question",
  },
  "quiz.correct": {
    kz: "Дұрыс!",
    ru: "Правильно!",
    en: "Correct!",
  },
  "quiz.incorrect": {
    kz: "Қате. Қайтадан көріңіз!",
    ru: "Неверно. Попробуйте еще раз!",
    en: "Incorrect. Try again!",
  },
  "quiz.btn.next": {
    kz: "Келесі сұрақ",
    ru: "Следующий вопрос",
    en: "Next Question",
  },
  "quiz.btn.result": {
    kz: "Нәтижені көру",
    ru: "Посмотреть результат",
    en: "View Result",
  },

  // Lab Drag Drop UI
  "dd.title": {
    kz: "Drag & Drop тапсырмасы",
    ru: "Задание Drag & Drop",
    en: "Drag & Drop Activity",
  },
  "dd.desc": {
    kz: "Терминдерді сәйкес анықтамаларға сүйреп апарыңыз",
    ru: "Перетащите термины к соответствующим определениям",
    en: "Drag and drop the terms to their corresponding definitions",
  },
  "dd.terms": {
    kz: "Терминдер",
    ru: "Термины",
    en: "Terms",
  },
  "dd.terms.all_placed": {
    kz: "Барлық терминдер орналастырылды",
    ru: "Все термины размещены",
    en: "All terms have been placed",
  },
  "dd.definitions": {
    kz: "Анықтамалар",
    ru: "Определения",
    en: "Definitions",
  },
  "dd.placeholder": {
    kz: "Терминді осы жерге сүйреңіз",
    ru: "Перетащите термин сюда",
    en: "Drag a term here",
  },
  "dd.btn.check": {
    kz: "Тексеру",
    ru: "Проверить",
    en: "Check Answers",
  },
  "dd.result.title": {
    kz: "Drag & Drop нәтижесі",
    ru: "Результат Drag & Drop",
    en: "Drag & Drop Result",
  },
  "dd.result.perfect": {
    kz: "Керемет! Барлық жауап дұрыс!",
    ru: "Отлично! Все ответы верны!",
    en: "Excellent! All answers are correct!",
  },
  "dd.result.good": {
    kz: "Жақсы нәтиже! Қателерді тексеріңіз.",
    ru: "Хороший результат! Проверьте ошибки.",
    en: "Good result! Review your mistakes.",
  },
  "dd.result.poor": {
    kz: "Тақырыпты қайта зерттеп, тапсырманы қайталаңыз.",
    ru: "Изучите тему заново и повторите задание.",
    en: "Study the topic again and retry the activity.",
  },
  "dd.your_answer": {
    kz: "Сіздің жауабыңыз:",
    ru: "Ваш ответ:",
    en: "Your answer:",
  },
};
