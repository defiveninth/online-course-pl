import type { LabTopic } from "./lab-data";
import type { Locale } from "./translations";

export const labTopicsLocalized: Record<string, Record<Locale, LabTopic>> = {
  cell: {
    kz: {
      id: "cell",
      title: "Жасуша құрылысы",
      subtitle: "Тірі организмнің негізі",
      description: "Жасуша - барлық тірі организмдердің құрылымдық және функционалдық бірлігі. Бұл модульде жасушаның негізгі бөліктерін зерттейсіз.",
      steps: [
        {
          title: "Жасуша мембранасы",
          text: "Жасуша мембранасы - жасушаны қоршаған қорғаныш қабаты. Ол жартылай өткізгіш - яғни жасушаға заттардың кіруін және шығуын реттейді. Фосфолипидтердің қос қабатынан тұрады.",
        },
        {
          title: "Ядро",
          text: "Ядро - жасушаның басқару орталығы. Онда ДНҚ сақталады және генетикалық ақпарат беріледі. Ядрошық РНҚ синтезінде маңызды рөл атқарады.",
        },
        {
          title: "Митохондрия",
          text: "Митохондрия - жасушаның энергия станциясы. Ол тағам молекулаларын ыдыратып, АТФ (аденозинтрифосфат) түрінде энергия өндіреді. Жасуша жұмысының 90% энергиясы осында жасалады.",
        },
        {
          title: "Эндоплазмалық тор",
          text: "Эндоплазмалық тор (ЭПТ) - ақуыздар мен липидтерді синтездейтін мембраналық жүйе. Кедір-бұдыр ЭПТ бетінде рибосомалар орналасқан, тегіс ЭПТ липидтерді синтездейді.",
        },
        {
          title: "Гольджи аппараты",
          text: "Гольджи аппараты - жасушада өндірілген заттарды өңдейді, буып-түйеді және жөнелтеді. Ол жасушаның \"пошта қызметі\" ретінде жұмыс істейді.",
        },
        {
          title: "Рибосомалар",
          text: "Рибосомалар - ақуыз синтезі жүретін кішкентай құрылымдар. Олар мРНҚ-дағы генетикалық кодты оқып, аминқышқылдарынан ақуыз тізбегін құрастырады.",
        },
      ],
      parts: [
        "Жасуша мембранасы",
        "Ядро",
        "Митохондрия",
        "Эндоплазмалық тор",
        "Гольджи аппараты",
        "Рибосомалар",
      ],
      fact: "Адам денесінде шамамен 37,2 триллион жасуша бар! Ал жасушалар секундына 3,8 миллион рет бөлінеді.",
      quiz: [
        {
          question: "Жасушаның энергия станциясы қалай аталады?",
          options: ["Ядро", "Митохондрия", "Рибосома", "Лизосома"],
          correct: 1,
        },
        {
          question: "ДНҚ жасушаның қай бөлігінде сақталады?",
          options: [
            "Митохондрияда",
            "Рибосомада",
            "Ядрода",
            "Гольджи аппаратында",
          ],
          correct: 2,
        },
        {
          question: "Жасуша мембранасы не үшін қажет?",
          options: [
            "Энергия өндіру",
            "Ақуыз синтезі",
            "Заттардың кіруін реттеу",
            "ДНҚ сақтау",
          ],
          correct: 2,
        },
        {
          question: "Ақуыз синтезін қай органоид жүргізеді?",
          options: [
            "Митохондрия",
            "Лизосома",
            "Гольджи аппараты",
            "Рибосома",
          ],
          correct: 3,
        },
        {
          question: "Гольджи аппаратының қызметі?",
          options: [
            "Энергия өндіру",
            "Заттарды өңдеу және жөнелту",
            "ДНҚ көшіру",
            "Жасушаны қорғау",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Жасуша мембранасы",
          definition: "Жасушаны қоршаған қорғаныш қабаты, заттардың кіруін реттейді",
        },
        {
          term: "Ядро",
          definition: "Жасушаның басқару орталығы, ДНҚ сақтайды",
        },
        {
          term: "Митохондрия",
          definition: "Жасушаның энергия станциясы, АТФ өндіреді",
        },
        {
          term: "Рибосома",
          definition: "Ақуыз синтезі жүретін кішкентай құрылым",
        },
        {
          term: "Гольджи аппараты",
          definition: "Заттарды өңдейді, буып-түйеді және жөнелтеді",
        },
        {
          term: "Эндоплазмалық тор",
          definition: "Ақуыздар мен липидтерді синтездейтін мембраналық жүйе",
        },
      ],
    },
    ru: {
      id: "cell",
      title: "Строение клетки",
      subtitle: "Основа живого организма",
      description: "Клетка — структурная и функциональная единица всех живых организмов. В этом модуле вы изучите основные органоиды и части клетки.",
      steps: [
        {
          title: "Клеточная мембрана",
          text: "Клеточная мембрана — защитная оболочка, окружающая клетку. Она полупроницаема — то есть регулирует вход и выход веществ из клетки. Состоит из двойного слоя фосфолипидов.",
        },
        {
          title: "Ядро",
          text: "Ядро — центр управления клеткой. В нем хранится ДНК и передается генетическая информация. Ядрышко играет важную роль в синтезе РНК.",
        },
        {
          title: "Митохондрия",
          text: "Митохондрия — энергетическая станция клетки. Она расщепляет молекулы пищи и вырабатывает энергию в виде АТФ (аденозинтрифосфат). Здесь производится 90% энергии для работы клетки.",
        },
        {
          title: "Эндоплазматическая сеть",
          text: "Эндоплазматическая сеть (ЭПС) — мембранная система, синтезирующая белки и липиды. На поверхности шероховатой ЭПС расположены рибосомы, а гладкая ЭПС синтезирует липиды.",
        },
        {
          title: "Аппарат Гольджи",
          text: "Аппарат Гольджи — обрабатывает, упаковывает и отправляет вещества, произведенные в клетке. Он работает как «почтовая служба» клетки.",
        },
        {
          title: "Рибосомы",
          text: "Рибосомы — крошечные структуры, в которых происходит синтез белка. Они считывают генетический код на мРНК и собирают белковую цепь из аминокислот.",
        },
      ],
      parts: [
        "Клеточная мембрана",
        "Ядро",
        "Митохондрия",
        "Эндоплазматическая сеть",
        "Аппарат Гольджи",
        "Рибосомы",
      ],
      fact: "В организме человека около 37,2 триллионов клеток! При этом они делятся со скоростью 3,8 миллиона раз в секунду.",
      quiz: [
        {
          question: "Как называется энергетическая станция клетки?",
          options: ["Ядро", "Митохондрия", "Рибосома", "Лизосома"],
          correct: 1,
        },
        {
          question: "В какой части клетки хранится ДНК?",
          options: ["В митохондрии", "В рибосоме", "В ядре", "В аппарате Гольджи"],
          correct: 2,
        },
        {
          question: "Для чего нужна клеточная мембрана?",
          options: [
            "Производство энергии",
            "Синтез белка",
            "Регулирование входа веществ",
            "Хранение ДНК",
          ],
          correct: 2,
        },
        {
          question: "Какой органоид осуществляет синтез белка?",
          options: ["Митохондрия", "Лизосома", "Аппарат Гольджи", "Рибосома"],
          correct: 3,
        },
        {
          question: "Какова функция аппарата Гольджи?",
          options: [
            "Производство энергии",
            "Обработка и отправка веществ",
            "Копирование ДНК",
            "Защита клетки",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Клеточная мембрана",
          definition: "Защитная оболочка клетки, регулирующая вход веществ",
        },
        {
          term: "Ядро",
          definition: "Центр управления клеткой, хранящий ДНК",
        },
        {
          term: "Митохондрия",
          definition: "Энергетическая станция клетки, вырабатывающая АТФ",
        },
        {
          term: "Рибосома",
          definition: "Крошечная структура, где происходит синтез белка",
        },
        {
          term: "Аппарат Гольджи",
          definition: "Обрабатывает, упаковывает и отправляет вещества",
        },
        {
          term: "Эндоплазматическая сеть",
          definition: "Мембранная система, синтезирующая белки и липиды",
        },
      ],
    },
    en: {
      id: "cell",
      title: "Cell Structure",
      subtitle: "The Basis of Living Organisms",
      description: "The cell is the basic structural and functional unit of all living organisms. In this module, you will explore the main parts of the cell.",
      steps: [
        {
          title: "Cell Membrane",
          text: "The cell membrane is the protective barrier surrounding the cell. It is semi-permeable, meaning it regulates the entry and exit of substances. It consists of a phospholipid bilayer.",
        },
        {
          title: "Nucleus",
          text: "The nucleus is the control center of the cell. It stores DNA and transmits genetic information. The nucleolus plays a key role in RNA synthesis.",
        },
        {
          title: "Mitochondria",
          text: "Mitochondria are the powerhouses of the cell. They break down food molecules and generate energy in the form of ATP (adenosine triphosphate). About 90% of cellular energy is produced here.",
        },
        {
          title: "Endoplasmic Reticulum",
          text: "The endoplasmic reticulum (ER) is a membrane network that synthesizes proteins and lipids. Rough ER has ribosomes on its surface, while smooth ER synthesizes lipids.",
        },
        {
          title: "Golgi Apparatus",
          text: "The Golgi apparatus processes, packages, and distributes substances produced within the cell. It functions as the cell's 'postal service'.",
        },
        {
          title: "Ribosomes",
          text: "Ribosomes are tiny structures where protein synthesis occurs. They read the genetic code on mRNA and assemble amino acid chains into proteins.",
        },
      ],
      parts: [
        "Cell Membrane",
        "Nucleus",
        "Mitochondria",
        "Endoplasmic Reticulum",
        "Golgi Apparatus",
        "Ribosomes",
      ],
      fact: "There are about 37.2 trillion cells in the human body! Cells divide at an astronomical rate of 3.8 million times per second.",
      quiz: [
        {
          question: "What is the powerhouse of the cell called?",
          options: ["Nucleus", "Mitochondria", "Ribosome", "Lysosome"],
          correct: 1,
        },
        {
          question: "Where is DNA stored in the cell?",
          options: ["In mitochondria", "In ribosome", "In nucleus", "In Golgi apparatus"],
          correct: 2,
        },
        {
          question: "What is the function of the cell membrane?",
          options: [
            "Energy production",
            "Protein synthesis",
            "Regulating entry of substances",
            "DNA storage",
          ],
          correct: 2,
        },
        {
          question: "Which organelle synthesizes proteins?",
          options: ["Mitochondria", "Lysosome", "Golgi apparatus", "Ribosome"],
          correct: 3,
        },
        {
          question: "What is the function of the Golgi apparatus?",
          options: [
            "Energy production",
            "Processing and shipping substances",
            "DNA replication",
            "Protecting the cell",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Cell Membrane",
          definition: "Protective layer surrounding the cell, regulates entry of substances",
        },
        {
          term: "Nucleus",
          definition: "Control center of the cell, stores genetic information (DNA)",
        },
        {
          term: "Mitochondria",
          definition: "Powerhouse of the cell, produces energy in the form of ATP",
        },
        {
          term: "Ribosome",
          definition: "Tiny structure where protein synthesis takes place",
        },
        {
          term: "Golgi Apparatus",
          definition: "Processes, packages, and distributes cellular products",
        },
        {
          term: "Endoplasmic Reticulum",
          definition: "Membrane system synthesizing proteins and lipids",
        },
      ],
    },
  },
  heart: {
    kz: {
      id: "heart",
      title: "Жүрек жұмысы",
      subtitle: "Қан айналым жүйесі",
      description: "Жүрек - қан айналым жүйесінің орталық мүшесі. Ол қанды бүкіл дене бойынша айдап, ағзалар мен тіндерді оттегімен қамтамасыз етеді.",
      steps: [
        {
          title: "Жүрек құрылысы",
          text: "Жүрек - бұлшықет мүше, ол 4 камерадан тұрады: 2 жүрекше (жоғарғы) және 2 қарынша (төменгі). Оң жағы оттегісіз қанмен, сол жағы оттегімен бай қанмен жұмыс істейді.",
        },
        {
          title: "Оң жақ жүрекше",
          text: "Оң жақ жүрекше денеден қайтып келген оттегісіз (венозды) қанды қабылдайды. Жоғарғы және төменгі қуыс веналар арқылы қан осы жерге келіп құйылады.",
        },
        {
          title: "Оң жақ қарынша",
          text: "Оң жақ қарынша оттегісіз қанды өкпе артериясы арқылы өкпеге жібереді. Онда қан оттегімен байытылып, көмірқышқыл газынан тазартылады.",
        },
        {
          title: "Сол жақ жүрекше",
          text: "Сол жақ жүрекше өкпеден келген оттегімен бай (артериялық) қанды қабылдайды. 4 өкпе венасы арқылы қан осы жерге келеді.",
        },
        {
          title: "Сол жақ қарынша",
          text: "Сол жақ қарынша - жүректің ең қуатты бөлігі. Ол оттегімен бай қанды аорта арқылы бүкіл денеге жібереді. Қабырғасы басқа камераларға қарағанда қалыңырақ.",
        },
        {
          title: "Қан айналым циклы",
          text: "Жүрек минутына 60-100 рет соғады. Бір циклда: дене -> оң жүрекше -> оң қарынша -> өкпе -> сол жүрекше -> сол қарынша -> дене. Бүкіл процесс 1 минуттан аз уақытта аяқталады.",
        },
      ],
      parts: [
        "Оң жақ жүрекше",
        "Сол жақ жүрекше",
        "Оң жақ қарынша",
        "Сол жақ қарынша",
        "Аорта",
        "Өкпе артериясы",
      ],
      fact: "Жүрек өмір бойы тоқтаусыз жұмыс істейді - ол бір жылда 35 миллион реттен артық соғады! Өмір бойына шамамен 2,5 миллиард рет.",
      quiz: [
        {
          question: "Жүрек неше камерадан тұрады?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "Оттегімен бай қанды бүкіл денеге қай бөлік жібереді?",
          options: [
            "Оң жақ қарынша",
            "Сол жақ қарынша",
            "Оң жақ жүрекше",
            "Сол жақ жүрекше",
          ],
          correct: 1,
        },
        {
          question: "Қан оттегімен қай мүшеде байытылады?",
          options: ["Жүректе", "Өкпеде", "Бауырда", "Бүйректе"],
          correct: 1,
        },
        {
          question: "Жүрек минутына шамамен қанша рет соғады?",
          options: ["20-40", "60-100", "150-200", "200-300"],
          correct: 1,
        },
        {
          question: "Ең қуатты жүрек камерасы қайсы?",
          options: [
            "Оң жақ жүрекше",
            "Оң жақ қарынша",
            "Сол жақ жүрекше",
            "Сол жақ қарынша",
          ],
          correct: 3,
        },
      ],
      dragDrop: [
        {
          term: "Оң жақ жүрекше",
          definition: "Денеден қайтып келген оттегісіз қанды қабылдайды",
        },
        {
          term: "Оң жақ қарынша",
          definition: "Оттегісіз қанды өкпеге жібереді",
        },
        {
          term: "Сол жақ жүрекше",
          definition: "Өкпеден келген оттегімен бай қанды қабылдайды",
        },
        {
          term: "Сол жақ қарынша",
          definition: "Оттегімен бай қанды бүкіл денеге жібереді",
        },
        {
          term: "Аорта",
          definition: "Ең ірі артерия, оттегімен бай қанды тасымалдайды",
        },
        {
          term: "Өкпе артериясы",
          definition: "Оттегісіз қанды жүректен өкпеге апаратын тамыр",
        },
      ],
    },
    ru: {
      id: "heart",
      title: "Работа сердца",
      subtitle: "Кровеносная система",
      description: "Сердце — центральный орган кровеносной системы. Оно перекачивает кровь по всему организму, снабжая органы и ткани кислородом.",
      steps: [
        {
          title: "Строение сердца",
          text: "Сердце — мышечный орган, состоящий из 4 камер: 2 предсердий (верхних) и 2 желудочков (нижних). Правая сторона работает с бедной кислородом кровью, левая — с богатой.",
        },
        {
          title: "Правое предсердие",
          text: "Правое предсердие принимает венозную (бедную кислородом) кровь, возвращающуюся от тела. Кровь поступает сюда через верхнюю и нижнюю полые вены.",
        },
        {
          title: "Правый желудочек",
          text: "Правый желудочек направляет бедную кислородом кровь в легкие через легочную артерию. Там она насыщается кислородом и очищается от углекислого газа.",
        },
        {
          title: "Левое предсердие",
          text: "Левое предсердие принимает артериальную (богатую кислородом) кровь из легких. Кровь поступает сюда по четырем легочным венам.",
        },
        {
          title: "Левый желудочек",
          text: "Левый желудочек — самая мощная часть сердца. Он выталкивает богатую кислородом кровь в аорту для снабжения всего организма. Его стенка толще, чем у других камер.",
        },
        {
          title: "Цикл кровообращения",
          text: "Сердце сокращается 60-100 раз в минуту. В одном цикле: тело -> правое предсердие -> правый желудочек -> легкие -> левое предсердие -> левый желудочек -> тело. Весь процесс занимает менее минуты.",
        },
      ],
      parts: [
        "Правое предсердие",
        "Левое предсердие",
        "Правый желудочек",
        "Левый желудочек",
        "Аорта",
        "Легочная артерия",
      ],
      fact: "Сердце работает непрерывно всю жизнь — оно бьется более 35 миллионов раз в год! А за всю жизнь человека — около 2,5 миллиардов раз.",
      quiz: [
        {
          question: "Из скольких камер состоит сердце?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "Какая часть отправляет богатую кислородом кровь ко всему телу?",
          options: [
            "Правый желудочек",
            "Левый желудочек",
            "Правое предсердие",
            "Левое предсердие",
          ],
          correct: 1,
        },
        {
          question: "В каком органе кровь насыщается кислородом?",
          options: ["В сердце", "В легких", "В печени", "В почках"],
          correct: 1,
        },
        {
          question: "Сколько примерно раз в минуту бьется сердце?",
          options: ["20-40", "60-100", "150-200", "200-300"],
          correct: 1,
        },
        {
          question: "Какая камера сердца является самой мощной?",
          options: [
            "Правое предсердие",
            "Правый желудочек",
            "Левое предсердие",
            "Левый желудочек",
          ],
          correct: 3,
        },
      ],
      dragDrop: [
        {
          term: "Правое предсердие",
          definition: "Принимает бедную кислородом кровь, возвращающуюся от тела",
        },
        {
          term: "Правый желудочек",
          definition: "Направляет бедную кислородом кровь в легкие",
        },
        {
          term: "Левое предсердие",
          definition: "Принимает богатую кислородом кровь, поступающую из легких",
        },
        {
          term: "Левый желудочек",
          definition: "Перекачивает богатую кислородом кровь ко всему телу",
        },
        {
          term: "Аорта",
          definition: "Крупнейшая артерия, переносящая богатую кислородом кровь",
        },
        {
          term: "Легочная артерия",
          definition: "Сосуд, несущий бедную кислородом кровь от сердца к легким",
        },
      ],
    },
    en: {
      id: "heart",
      title: "Heart Function",
      subtitle: "Circulatory System",
      description: "The heart is the central organ of the circulatory system. It pumps blood throughout the entire body, delivering oxygen to organs and tissues.",
      steps: [
        {
          title: "Heart Anatomy",
          text: "The heart is a muscular organ consisting of 4 chambers: 2 atria (upper) and 2 ventricles (lower). The right side handles oxygen-poor blood, while the left side handles oxygen-rich blood.",
        },
        {
          title: "Right Atrium",
          text: "The right atrium receives oxygen-poor (deoxygenated) blood returning from the body. Blood flows into here through the superior and inferior vena cava.",
        },
        {
          title: "Right Ventricle",
          text: "The right ventricle pumps the oxygen-poor blood through the pulmonary artery into the lungs. In the lungs, blood absorbs oxygen and releases carbon dioxide.",
        },
        {
          title: "Left Atrium",
          text: "The left atrium receives oxygen-rich (oxygenated) blood from the lungs. The blood arrives here through four pulmonary veins.",
        },
        {
          title: "Left Ventricle",
          text: "The left ventricle is the strongest chamber of the heart. It pumps oxygen-rich blood through the aorta to the entire body. Its muscular wall is much thicker than the other chambers.",
        },
        {
          title: "Circulatory Cycle",
          text: "The heart beats 60-100 times per minute. The sequence is: body -> right atrium -> right ventricle -> lungs -> left atrium -> left ventricle -> body. The entire cycle takes less than a minute.",
        },
      ],
      parts: [
        "Right Atrium",
        "Left Atrium",
        "Right Ventricle",
        "Left Ventricle",
        "Aorta",
        "Pulmonary Artery",
      ],
      fact: "The heart works non-stop throughout your lifetime, beating more than 35 million times a year! That is about 2.5 billion beats in a lifetime.",
      quiz: [
        {
          question: "How many chambers does the heart have?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "Which chamber sends oxygen-rich blood to the entire body?",
          options: [
            "Right Ventricle",
            "Left Ventricle",
            "Right Atrium",
            "Left Atrium",
          ],
          correct: 1,
        },
        {
          question: "In which organ is blood enriched with oxygen?",
          options: ["Heart", "Lungs", "Liver", "Kidneys"],
          correct: 1,
        },
        {
          question: "Approximately how many times does the heart beat per minute?",
          options: ["20-40", "60-100", "150-200", "200-300"],
          correct: 1,
        },
        {
          question: "Which chamber of the heart is the most powerful?",
          options: [
            "Right Atrium",
            "Right Ventricle",
            "Left Atrium",
            "Left Ventricle",
          ],
          correct: 3,
        },
      ],
      dragDrop: [
        {
          term: "Right Atrium",
          definition: "Receives oxygen-poor blood returning from the body",
        },
        {
          term: "Right Ventricle",
          definition: "Pumps oxygen-poor blood to the lungs",
        },
        {
          term: "Left Atrium",
          definition: "Receives oxygen-rich blood from the lungs",
        },
        {
          term: "Left Ventricle",
          definition: "Pumps oxygen-rich blood to the entire body",
        },
        {
          term: "Aorta",
          definition: "The largest artery, transports oxygenated blood",
        },
        {
          term: "Pulmonary Artery",
          definition: "Vessel that carries oxygen-poor blood from heart to lungs",
        },
      ],
    },
  },
  photosynthesis: {
    kz: {
      id: "photosynthesis",
      title: "Фотосинтез",
      subtitle: "Өсімдіктердің тамақтануы",
      description: "Фотосинтез - өсімдіктердің жарық энергиясын пайдаланып, бейорганикалық заттардан органикалық заттар түзу процесі.",
      steps: [
        {
          title: "Жарық энергиясы",
          text: "Фотосинтез күн жарығынан басталады. Жарық жапырақ бетіне түскенде, хлоропласттардағы хлорофилл пигменті оны сіңіреді. Хлорофилл жасыл түсті болғандықтан, өсімдіктер жасыл көрінеді.",
        },
        {
          title: "Су сіңіру",
          text: "Өсімдік тамырлары арқылы топырақтан суды (H2O) сіңіреді. Су өзек бойымен жапырақтарға жеткізіледі. Бұл транспирация процесі арқылы жүреді.",
        },
        {
          title: "Көмірқышқыл газын сіңіру",
          text: "Жапырақтардағы устьице (кішкентай тесіктер) арқылы ауадан көмірқышқыл газы (CO2) кіреді. Устьицелер ашылып-жабылу арқылы газ алмасуды реттейді.",
        },
        {
          title: "Жарық реакциясы",
          text: "Хлоропласттардың тилакоид мембрасында жарық реакциясы жүреді. Жарық энергиясы су молекулаларын ыдыратады (фотолиз), АТФ пен НАДФН түзіледі, оттегі бөлінеді.",
        },
        {
          title: "Қараңғы реакция (Кальвин циклы)",
          text: "Стромада АТФ пен НАДФН энергиясы арқылы CO2 молекулалары глюкозаға (C6H12O6) айналады. Бұл Кальвин циклы деп аталады.",
        },
        {
          title: "Жалпы теңдеу",
          text: "6CO2 + 6H2O + жарық энергиясы -> C6H12O6 + 6O2. Яғни: 6 молекула көмірқышқыл газы + 6 молекула су = 1 молекула глюкоза + 6 молекула оттегі.",
        },
      ],
      parts: [
        "Жарық энергиясы",
        "Хлорофилл",
        "Көмірқышқыл газы (CO2)",
        "Су (H2O)",
        "Глюкоза (C6H12O6)",
        "Оттегі (O2)",
      ],
      fact: "Бір ірі ағаш жылына 100 кг-ға дейін оттегі шығарады - бұл 2 адамға жеткілікті! Ал бүкіл Жер атмосферасындағы оттегінің 70%-ын теңіз балдырлары өндіреді.",
      quiz: [
        {
          question: "Фотосинтез қай органоидта жүреді?",
          options: ["Митохондрияда", "Хлоропластта", "Ядрода", "Рибосомада"],
          correct: 1,
        },
        {
          question: "Фотосинтездің жанама өнімі не?",
          options: ["Көмірқышқыл газы", "Су", "Оттегі", "Азот"],
          correct: 2,
        },
        {
          question: "Хлорофилл қай түсті сіңірмейді?",
          options: ["Қызыл", "Көк", "Жасыл", "Күлгін"],
          correct: 2,
        },
        {
          question: "CO2 жапыраққа қай жолмен кіреді?",
          options: ["Тамыр арқылы", "Сабақ арқылы", "Устьице арқылы", "Гүл арқылы"],
          correct: 2,
        },
        {
          question: "Фотосинтездің негізгі өнімі не?",
          options: ["Крахмал", "Глюкоза", "Ақуыз", "Май"],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Хлорофилл",
          definition: "Жарық энергиясын сіңіретін жасыл пигмент",
        },
        {
          term: "Устьице",
          definition: "Жапырақтағы CO2 кіретін кішкентай тесіктер",
        },
        {
          term: "Тилакоид",
          definition: "Жарық реакциясы жүретін хлоропласт мембранасы",
        },
        {
          term: "Кальвин циклы",
          definition: "CO2 молекулалары глюкозаға айналатын қараңғы реакция",
        },
        {
          term: "Фотолиз",
          definition: "Жарық энергиясымен су молекулаларын ыдырату",
        },
        {
          term: "Глюкоза",
          definition: "Фотосинтездің негізгі органикалық өнімі (C6H12O6)",
        },
      ],
    },
    ru: {
      id: "photosynthesis",
      title: "Фотосинтез",
      subtitle: "Питание растений",
      description: "Фотосинтез — процесс образования органических веществ из неорганических при использовании световой энергии растениями.",
      steps: [
        {
          title: "Световая энергия",
          text: "Фотосинтез начинается с солнечного света. Когда свет падает на лист, пигмент хлорофилл в хлоропластах поглощает его. Благодаря хлорофиллу растения кажутся зелеными.",
        },
        {
          title: "Поглощение воды",
          text: "Растение поглощает воду (H2O) из почвы через свои корни. Вода транспортируется к листьям по стеблю. Этот процесс происходит посредством транспирации.",
        },
        {
          title: "Поглощение углекислого газа",
          text: "Через устьица (крошечные отверстия на листьях) углекислый газ (CO2) из воздуха поступает внутрь. Устьица регулируют газообмен, открываясь и закрываясь.",
        },
        {
          title: "Световая фаза",
          text: "На мембранах тилакоидов хлоропластов протекает световая реакция. Световая энергия расщепляет молекулы воды (фотолиз), образуя АТФ, НАДФН и выделяя кислород.",
        },
        {
          title: "Темновая фаза (цикл Кальвина)",
          text: "В строме с помощью энергии АТФ и НАДФН молекулы CO2 превращаются в глюкозу (C6H12O6). Это процесс называется циклом Кальвина.",
        },
        {
          title: "Общее уравнение",
          text: "6CO2 + 6H2O + световая энергия -> C6H12O6 + 6O2. То есть: 6 молекул углекислого газа + 6 молекул воды = 1 молекула глюкозы + 6 молекул кислорода.",
        },
      ],
      parts: [
        "Световая энергия",
        "Хлорофилл",
        "Углекислый газ (CO2)",
        "Вода (H2O)",
        "Глюкоза (C6H12O6)",
        "Кислород (O2)",
      ],
      fact: "Одно крупное дерево выделяет до 100 кг кислорода в год — этого достаточно для 2 человек! А 70% кислорода в атмосфере Земли вырабатывают морские водоросли.",
      quiz: [
        {
          question: "В каком органоиде происходит фотосинтез?",
          options: ["В митохондрии", "В хлоропласте", "В ядре", "В рибосоме"],
          correct: 1,
        },
        {
          question: "Что является побочным продуктом фотосинтеза?",
          options: ["Углекислый газ", "Вода", "Кислород", "Азот"],
          correct: 2,
        },
        {
          question: "Какой цвет спектра не поглощает хлорофилл?",
          options: ["Красный", "Синий", "Зеленый", "Фиолетовый"],
          correct: 2,
        },
        {
          question: "Каким путем CO2 попадает в лист?",
          options: ["Через корень", "Через стебель", "Через устьица", "Через цветок"],
          correct: 2,
        },
        {
          question: "Что является основным органическим продуктом фотосинтеза?",
          options: ["Крахмал", "Глюкоза", "Белок", "Жир"],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Хлорофилл",
          definition: "Зеленый пигмент, поглощающий световую энергию",
        },
        {
          term: "Устьица",
          definition: "Крошечные отверстия в листьях, через которые поступает CO2",
        },
        {
          term: "Тилакоид",
          definition: "Мембрана хлоропласта, на которой проходит световая фаза",
        },
        {
          term: "Цикл Кальвина",
          definition: "Темновая фаза, в которой молекулы CO2 превращаются в глюкозу",
        },
        {
          term: "Фотолиз",
          definition: "Расщепление молекул воды под действием световой энергии",
        },
        {
          term: "Глюкоза",
          definition: "Основной органический продукт фотосинтеза (C6H12O6)",
        },
      ],
    },
    en: {
      id: "photosynthesis",
      title: "Photosynthesis",
      subtitle: "Plant Nutrition",
      description: "Photosynthesis is the process by which plants use light energy to synthesize organic compounds from inorganic substances.",
      steps: [
        {
          title: "Light Energy",
          text: "Photosynthesis begins with sunlight. When light strikes the leaf's surface, the chlorophyll pigment in the chloroplasts absorbs it. Plants appear green because chlorophyll reflects green light.",
        },
        {
          title: "Water Absorption",
          text: "Plants absorb water (H2O) from the soil through their roots. Water is transported up the stem to the leaves. This happens via transpiration.",
        },
        {
          title: "Carbon Dioxide Absorption",
          text: "Carbon dioxide (CO2) from the air enters the leaf through stomata (tiny pores). The stomata regulate gas exchange by opening and closing.",
        },
        {
          title: "Light-dependent Reaction",
          text: "The light reactions occur in the thylakoid membranes of chloroplasts. Light energy splits water molecules (photolysis), producing ATP, NADPH, and releasing oxygen.",
        },
        {
          title: "Dark Reaction (Calvin Cycle)",
          text: "In the stroma, CO2 molecules are converted into glucose (C6H12O6) using energy from ATP and NADPH. This process is called the Calvin cycle.",
        },
        {
          title: "Overall Equation",
          text: "6CO2 + 6H2O + light energy -> C6H12O6 + 6O2. Meaning: 6 carbon dioxide molecules + 6 water molecules = 1 glucose molecule + 6 oxygen molecules.",
        },
      ],
      parts: [
        "Light Energy",
        "Chlorophyll",
        "Carbon Dioxide (CO2)",
        "Water (H2O)",
        "Glucose (C6H12O6)",
        "Oxygen (O2)",
      ],
      fact: "One large tree can produce up to 100 kg of oxygen a year — enough for 2 people! Marine algae produce 70% of the oxygen in Earth's atmosphere.",
      quiz: [
        {
          question: "In which organelle does photosynthesis take place?",
          options: ["In mitochondria", "In chloroplast", "In nucleus", "In ribosome"],
          correct: 1,
        },
        {
          question: "What is the key byproduct of photosynthesis?",
          options: ["Carbon dioxide", "Water", "Oxygen", "Nitrogen"],
          correct: 2,
        },
        {
          question: "Which color of light is NOT absorbed by chlorophyll?",
          options: ["Red", "Blue", "Green", "Violet"],
          correct: 2,
        },
        {
          question: "How does CO2 enter the leaf?",
          options: ["Through the root", "Through the stem", "Through stomata", "Through the flower"],
          correct: 2,
        },
        {
          question: "What is the primary organic product of photosynthesis?",
          options: ["Starch", "Glucose", "Protein", "Fat"],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Chlorophyll",
          definition: "Green pigment that absorbs light energy for photosynthesis",
        },
        {
          term: "Stomata",
          definition: "Tiny pores in the leaf through which CO2 enters",
        },
        {
          term: "Thylakoid",
          definition: "Chloroplast membrane where light-dependent reactions occur",
        },
        {
          term: "Calvin Cycle",
          definition: "Dark reaction in which CO2 molecules are converted to glucose",
        },
        {
          term: "Photolysis",
          definition: "Splitting of water molecules using light energy",
        },
        {
          term: "Glucose",
          definition: "The primary organic product of photosynthesis (C6H12O6)",
        },
      ],
    },
  },
  dna: {
    kz: {
      id: "dna",
      title: "ДНҚ құрылымы",
      subtitle: "Генетикалық код",
      description: "ДНҚ (дезоксирибонуклеин қышқылы) - тірі организмдердегі генетикалық ақпаратты сақтайтын молекула. Бұл модульде ДНҚ-ның құрылысы мен қызметін зерттейсіз.",
      steps: [
        {
          title: "Қос спираль",
          text: "ДНҚ қос спираль тәрізді құрылымға ие. Екі полинуклеотидті тізбек бір-бірінің айналасында оралған. Бұл құрылымды 1953 жылы Уотсон мен Крик ашқан.",
        },
        {
          title: "Нуклеотидтер",
          text: "ДНҚ 4 түрлі нуклеотидтен тұрады. Әр нуклеотид: дезоксирибоза (қант) + фосфат тобы + азотты негіз. Азотты негіздер: Аденин (А), Тимин (Т), Гуанин (Г), Цитозин (Ц).",
        },
        {
          title: "Комплементарлық жұптасу",
          text: "Аденин (А) әрқашан Тиминмен (Т) жұптасады - олар 2 сутектік байланыс түзеді. Гуанин (Г) әрқашан Цитозинмен (Ц) жұптасады - олар 3 сутектік байланыс түзеді.",
        },
        {
          title: "Ген ұғымы",
          text: "Ген - ДНҚ-ның белгілі бір белокты кодтайтын бөлігі. Адамда шамамен 20 000 - 25 000 ген бар. Гендер хромосомаларда орналасқан.",
        },
        {
          title: "Генетикалық код",
          text: "ДНҚ-дағы нуклеотидтер тізбегі генетикалық кодты құрайды. Әрбір 3 нуклеотид (кодон) бір аминқышқылын кодтайды. 20 аминқышқылы бар, ал кодондар саны 64.",
        },
        {
          title: "Репликация",
          text: "Репликация - ДНҚ-ның өзін көшіру процесі. Жасуша бөлінер алдында ДНҚ екі тізбекке ажырайды, әр тізбек негізінде жаңа комплементарлық тізбек синтезделеді.",
        },
      ],
      parts: [
        "Қос спираль",
        "Нуклеотидтер",
        "Аденин - Тимин",
        "Гуанин - Цитозин",
        "Ген",
        "Репликация",
      ],
      fact: "Адам ДНҚ-сын тарсаңыз, оның ұзындығы 2 метрден астам болады, бірақ ол 6 микрометрлік ядроға сыйып кетеді! Ал бір адамның барлық жасушаларындағы ДНҚ-ны жалғастырса, Күнге дейін 600 рет барып қайтуға болады.",
      quiz: [
        {
          question: "ДНҚ құрылымын кім ашты?",
          options: [
            "Мендель",
            "Уотсон мен Крик",
            "Дарвин",
            "Пастер",
          ],
          correct: 1,
        },
        {
          question: "Аденин қай нуклеотидпен жұптасады?",
          options: ["Гуанин", "Цитозин", "Тимин", "Урацил"],
          correct: 2,
        },
        {
          question: "ДНҚ-да неше түрлі нуклеотид бар?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "Кодон дегеніміз не?",
          options: [
            "1 нуклеотид",
            "2 нуклеотид",
            "3 нуклеотид тізбегі",
            "4 нуклеотид",
          ],
          correct: 2,
        },
        {
          question: "Репликация не үшін қажет?",
          options: [
            "Ақуыз синтезі",
            "Жасуша бөліну алдында ДНҚ көшіру",
            "Энергия өндіру",
            "Мутация түзу",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Аденин (А)",
          definition: "Тиминмен (Т) жұптасатын азотты негіз",
        },
        {
          term: "Гуанин (Г)",
          definition: "Цитозинмен (Ц) жұптасатын азотты негіз",
        },
        {
          term: "Нуклеотид",
          definition: "Дезоксирибоза + фосфат тобы + азотты негізден тұратын бірлік",
        },
        {
          term: "Кодон",
          definition: "Бір аминқышқылын кодтайтын 3 нуклеотид тізбегі",
        },
        {
          term: "Репликация",
          definition: "ДНҚ-ның жасуша бөліну алдында өзін көшіру процесі",
        },
        {
          term: "Ген",
          definition: "ДНҚ-ның белгілі бір белокты кодтайтын бөлігі",
        },
      ],
    },
    ru: {
      id: "dna",
      title: "Структура ДНК",
      subtitle: "Генетический код",
      description: "ДНК (дезоксирибонуклеиновая кислота) — молекула, хранящая генетическую информацию живых организмов. В этом модуле вы изучите структуру и функции ДНК.",
      steps: [
        {
          title: "Двойная спираль",
          text: "ДНК имеет структуру двойной спирали. Две полинуклеотидные цепи закручены вокруг друг друга. Эта структура была открыта Уотсоном и Криком в 1953 году.",
        },
        {
          title: "Нуклеотиды",
          text: "ДНК состоит из 4 типов нуклеотидов. Каждый нуклеотид содержит: дезоксирибозу (сахар) + фосфатную группу + азотистое основание. Азотистые основания: Аденин (А), Тимин (Т), Гуанин (Г), Цитозин (Ц).",
        },
        {
          title: "Комплементарное спаривание",
          text: "Аденин (А) всегда связывается с Тимином (Т) — они образуют 2 водородные связи. Гуанин (Г) всегда связывается с Цитозином (Ц) — они образуют 3 водородные связи.",
        },
        {
          title: "Понятие гена",
          text: "Ген — участок ДНК, кодирующий определенный белок. У человека около 20 000 - 25 000 генов. Гены расположены в хромосомах.",
        },
        {
          title: "Генетический код",
          text: "Последовательность нуклеотидов в ДНК образует генетический код. Каждые 3 нуклеотида (кодон) кодируют одну аминокислоту. Существует 20 аминокислот и 64 возможных кодона.",
        },
        {
          title: "Репликация",
          text: "Репликация — процесс самокопирования ДНК. Перед делением клетки ДНК разделяется на две цепи, и на основе каждой строится новая комплементарная цепь.",
        },
      ],
      parts: [
        "Двойная спираль",
        "Нуклеотиды",
        "Аденин - Тимин",
        "Гуанин - Цитозин",
        "Ген",
        "Репликация",
      ],
      fact: "Если растянуть ДНК человека, ее длина превысит 2 метра, но она умещается в ядре размером 6 микрометров! А если соединить ДНК всех клеток одного человека, можно долететь до Солнца и обратно 600 раз.",
      quiz: [
        {
          question: "Кто открыл структуру ДНК?",
          options: ["Мендель", "Уотсон и Крик", "Дарвин", "Пастер"],
          correct: 1,
        },
        {
          question: "С каким нуклеотидом спаривается Аденин?",
          options: ["Гуанин", "Цитозин", "Тимин", "Урацил"],
          correct: 2,
        },
        {
          question: "Сколько типов нуклеотидов содержится в ДНК?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "Что такое кодон?",
          options: [
            "1 нуклеотид",
            "2 нуклеотида",
            "Последовательность из 3 нуклеотидов",
            "4 нуклеотида",
          ],
          correct: 2,
        },
        {
          question: "Для чего нужна репликация?",
          options: [
            "Синтез белка",
            "Копирование ДНК перед делением клетки",
            "Производство энергии",
            "Создание мутаций",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Аденин (А)",
          definition: "Азотистое основание, спаривающееся с Тимином (Т)",
        },
        {
          term: "Гуанин (Г)",
          definition: "Азотистое основание, спаривающееся с Цитозином (Ц)",
        },
        {
          term: "Нуклеотид",
          definition: "Единица, состоящая из дезоксирибозы, фосфатной группы и азотистого основания",
        },
        {
          term: "Кодон",
          definition: "Последовательность из 3 нуклеотидов, кодирующая одну аминокислоту",
        },
        {
          term: "Репликация",
          definition: "Процесс самокопирования ДНК перед делением клетки",
        },
        {
          term: "Ген",
          definition: "Участок ДНК, кодирующий определенный белок",
        },
      ],
    },
    en: {
      id: "dna",
      title: "DNA Structure",
      subtitle: "Genetic Code",
      description: "DNA (deoxyribonucleic acid) is the molecule that carries genetic instructions for the development and functioning of all living organisms. In this module, you will explore the structure and function of DNA.",
      steps: [
        {
          title: "Double Helix",
          text: "DNA has a double helix structure. Two polynucleotide chains are wound around each other. This structure was discovered by Watson and Crick in 1953.",
        },
        {
          title: "Nucleotides",
          text: "DNA consists of 4 types of nucleotides. Each nucleotide is composed of: deoxyribose (sugar) + phosphate group + nitrogenous base. Nitrogenous bases are Adenine (A), Thymine (T), Guanine (G), and Cytosine (C).",
        },
        {
          title: "Complementary Base Pairing",
          text: "Adenine (A) always pairs with Thymine (T) via 2 hydrogen bonds. Guanine (G) always pairs with Cytosine (C) via 3 hydrogen bonds.",
        },
        {
          title: "Gene Concept",
          text: "A gene is a specific sequence of DNA that contains instructions for making a protein. Humans have about 20,000 to 25,000 genes located on chromosomes.",
        },
        {
          title: "Genetic Code",
          text: "The sequence of nucleotides in DNA forms the genetic code. Every 3 nucleotides (codon) codes for one specific amino acid. There are 20 amino acids and 64 possible codons.",
        },
        {
          title: "Replication",
          text: "Replication is the process of copying DNA. Before a cell divides, the DNA splits into two strands, and a new complementary strand is synthesized for each.",
        },
      ],
      parts: [
        "Double Helix",
        "Nucleotides",
        "Adenine - Thymine",
        "Guanine - Cytosine",
        "Gene",
        "Replication",
      ],
      fact: "Unwound DNA from a single human cell is about 2 meters long, yet it fits in a 6-micrometer nucleus! If you linked all DNA in your body together, it would stretch to the Sun and back 600 times.",
      quiz: [
        {
          question: "Who discovered the structure of DNA?",
          options: ["Mendel", "Watson and Crick", "Darwin", "Pasteur"],
          correct: 1,
        },
        {
          question: "Which nucleotide does Adenine pair with?",
          options: ["Guanine", "Cytosine", "Thymine", "Uracil"],
          correct: 2,
        },
        {
          question: "How many types of nucleotides are in DNA?",
          options: ["2", "3", "4", "5"],
          correct: 2,
        },
        {
          question: "What is a codon?",
          options: [
            "1 nucleotide",
            "2 nucleotides",
            "A sequence of 3 nucleotides",
            "4 nucleotides",
          ],
          correct: 2,
        },
        {
          question: "Why is replication necessary?",
          options: [
            "Protein synthesis",
            "Copying DNA before cell division",
            "Energy production",
            "Creating mutations",
          ],
          correct: 1,
        },
      ],
      dragDrop: [
        {
          term: "Adenine (A)",
          definition: "Nitrogenous base that always pairs with Thymine (T)",
        },
        {
          term: "Guanine (G)",
          definition: "Nitrogenous base that always pairs with Cytosine (C)",
        },
        {
          term: "Nucleotide",
          definition: "Building block made of deoxyribose, phosphate, and nitrogenous base",
        },
        {
          term: "Codon",
          definition: "A sequence of 3 nucleotides that codes for a single amino acid",
        },
        {
          term: "Replication",
          definition: "The process by which DNA copies itself before cell division",
        },
        {
          term: "Gene",
          definition: "A segment of DNA that codes for a specific protein",
        },
      ],
    },
  },
};
