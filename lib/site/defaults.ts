import { t } from "./locales";

/**
 * Default content of the landing page in all three languages.
 * Everything here can be overridden from the admin panel (/admin/site); what the admin saves
 * is stored in the SiteContent table and wins over these values.
 */
/** Program facts: labels shared by all programs, and the "no custom button" marker. */
const L = {
  result: t("Результат", "Нәтиже", "Result"),
  format: t("Формат", "Формат", "Format"),
  language: t("Язык", "Тіл", "Language"),
  teachers: t("Преподаватели", "Оқытушылар", "Teachers"),
  teacher: t("Преподаватель", "Оқытушы", "Teacher"),
  forWhom: t("Для кого", "Кімге арналған", "Who it's for"),
  cities: t("Города", "Қалалар", "Cities"),
};
const fact = (label: ReturnType<typeof t>, value: ReturnType<typeof t>) => ({ label, value });
const noLink = { label: t("", "", ""), href: "" };
const person = {
  alina: t("Алина Жагулова", "Алина Жагулова", "Alina Zhagulova"),
  zauresh: t("Зауреш Смагулова", "Зауреш Смагулова", "Zauresh Smagulova"),
  zhannet: t("Жаннет Цой", "Жаннет Цой", "Zhannet Tsoi"),
  zhandos: t("Жандос Куандыков", "Жандос Куандыков", "Zhandos Kuandykov"),
  aigul: t("Айгуль Нарен", "Айгуль Нарен", "Aigul Naren"),
};
const names = (...p: ReturnType<typeof t>[]) => ({
  ru: p.map((x) => x.ru).join(", "),
  kk: p.map((x) => x.kk).join(", "),
  en: p.map((x) => x.en).join(", "),
});
const T = {
  alina: person.alina,
  alina_zauresh_zhannet_zhandos: names(person.alina, person.zauresh, person.zhannet, person.zhandos),
  aigul_zhannet: names(person.aigul, person.zhannet),
  zhannet_aigul: names(person.zhannet, person.aigul),
  alina_aigul_zhannet: names(person.alina, person.aigul, person.zhannet),
};

export const siteDefaults = {
  /** Contacts and links shared by every language. */
  settings: {
    phone: "+7 778 222 22 43",
    whatsapp: "https://wa.me/77782222243",
    telegram: "https://t.me/lie_profiling",
    instagram: "https://www.instagram.com/psychology.profiler",
    youtube: "https://youtube.com/@alinazhagulova",
    email: "",
    address: t(
      "Мангилик Ел 55/21, блок С4.2, КПП 7",
      "Мәңгілік Ел 55/21, С4.2 блогы, КПП 7",
      "55/21 Mangilik El Ave, block C4.2, checkpoint 7",
    ),
    whatsappAria: t("Написать в WhatsApp", "WhatsApp-қа жазу", "Message us on WhatsApp"),
  },

  meta: {
    title: t(
      "PrideX - школа профайлинга",
      "PrideX - профайлинг мектебі",
      "PrideX - School of Profiling",
    ),
    description: t(
      "Научитесь анализировать поведение людей и замечать то, что другие упускают: речь, невербальные сигналы и контекст. Авторская методика Алины Жагуловой.",
      "Адамдардың мінез-құлқын талдауды және басқалар байқамайтынды байқауды үйреніңіз: сөйлеу, вербалды емес сигналдар және контекст. Алина Жагулованың авторлық әдістемесі.",
      "Learn to analyse people's behaviour and notice what others miss: speech, non-verbal signals and context. The author's method of Alina Zhagulova.",
    ),
  },

  header: {
    nav: [
      { label: t("О школе", "Мектеп туралы", "About"), href: "#about" },
      { label: t("Основатель", "Негізін қалаушы", "Founder"), href: "#founder" },
      { label: t("Программы", "Бағдарламалар", "Programs"), href: "#programs" },
      { label: t("Преподаватели", "Оқытушылар", "Teachers"), href: "#teachers" },
      { label: t("Практика", "Практика", "Practice"), href: "#streams" },
      { label: t("Отзывы", "Пікірлер", "Reviews"), href: "#reviews" },
      { label: t("Контакты", "Байланыс", "Contacts"), href: "#contacts" },
    ],
    chooseProgram: t("Выбрать программу", "Бағдарламаны таңдау", "Choose a program"),
    login: t("Войти", "Кіру", "Log in"),
    account: t("Личный кабинет", "Жеке кабинет", "My account"),
    homeAria: t("PrideX - на главную", "PrideX - басты бетке", "PrideX - home"),
    menuAria: t("Основное меню", "Негізгі мәзір", "Main menu"),
    openMenu: t("Открыть меню", "Мәзірді ашу", "Open menu"),
    closeMenu: t("Закрыть меню", "Мәзірді жабу", "Close menu"),
    languageAria: t("Язык сайта", "Сайт тілі", "Site language"),
  },

  hero: {
    title1: t("Школа", "Профайлинг", "School of"),
    title2: t("профайлинга", "мектебі", "profiling"),
    brand: "PrideX",
    /** "1" puts the brand on the first line (Kazakh: PRIDEX Профайлинг мектебі); empty keeps it last. */
    brandFirst: t("", "1", ""),
    lead: t(
      "Научитесь анализировать поведение людей и замечать то, что другие упускают: речь, невербальные сигналы и контекст.",
      "Адамдардың мінез-құлқын талдауды және басқалар байқамайтынды байқауды үйреніңіз: сөйлеу, вербалды емес сигналдар және контекст.",
      "Learn to analyse people's behaviour and notice what others miss: speech, non-verbal signals and context.",
    ),
    authorBold: t(
      "Авторская методика Алины Жагуловой.",
      "Алина Жагулованың авторлық әдістемесі.",
      "The author's method of Alina Zhagulova.",
    ),
    authorText: t(
      "Последовательная теория, практические разборы и работа с реальными ситуациями.",
      "Жүйелі теория, практикалық талдаулар және нақты жағдайлармен жұмыс.",
      "Consistent theory, practical case studies and work with real situations.",
    ),
    quote: t(
      "Исполнение ваших желаний не зависит от мнения других людей",
      "Тілектеріңіздің орындалуы басқа адамдардың пікіріне байланысты емес",
      "The fulfilment of your desires does not depend on the opinions of other people",
    ),
    consult: t("Получить консультацию", "Кеңес алу", "Get a consultation"),
    chooseProgram: t("Выбрать программу", "Бағдарламаны таңдау", "Choose a program"),
    /** Four pills orbiting the emblem (positions are fixed, only the text changes). */
    tags: [
      { label: t("Жесты", "Ым-ишара", "Gestures") },
      { label: t("Мимика", "Мимика", "Facial expressions") },
      { label: t("Речь", "Сөйлеу", "Speech") },
      { label: t("Контекст", "Контекст", "Context") },
    ],
  },

  about: {
    title: t("О школе", "Мектеп туралы", "About the school"),
    lead: t("Школа профайлинга PRIDEX основана Алиной Жагуловой и сегодня является одной из лучших школ профайлинга. Мы учим не смотреть, а наблюдать: видеть за словами настоящие эмоции, мотивы и намерения человека.", "PRIDEX профайлинг мектебінің негізін Алина Жагулова қалаған және ол бүгінде ең үздік профайлинг мектептерінің бірі. Біз жай қарауды емес, бақылауды үйретеміз: сөздің астарынан адамның шынайы эмоцияларын, уәждері мен ниетін көруді.", "The PRIDEX School of Profiling was founded by Alina Zhagulova and today is one of the best profiling schools. We teach you not just to look, but to observe: to see a person's true emotions, motives and intentions behind their words."),
    missionTitle: t("Наша миссия", "Біздің миссиямыз", "Our mission"),
    mission: t("Сделать понимание людей навыком, доступным каждому. Мы верим, что человек, который умеет читать другого, принимает более точные решения, строит честные отношения и защищает себя от манипуляций и обмана.", "Адамдарды түсінуді әркімге қолжетімді дағдыға айналдыру. Біз басқа адамды «оқи» алатын адам дәлірек шешім қабылдайды, адал қарым-қатынас құрады және өзін манипуляция мен алдаудан қорғайды деп сенеміз.", "To make understanding people a skill available to everyone. We believe that a person who can read others makes more accurate decisions, builds honest relationships and protects themselves from manipulation and deception."),
    ideologyTitle: t("Наша идеология", "Біздің идеологиямыз", "Our ideology"),
    ideology: t("Профайлинг - это научно обоснованная система наблюдения, проверенная практикой: мимика, жесты, голос, поведение в стрессе. Мы учим делать выводы только на фактах и видимых сигналах и применять это знание бережно и этично, во благо людям.", "Профайлинг - бұл тәжірибеде тексерілген, ғылыми негізделген бақылау жүйесі: мимика, ым-ишара, дауыс, стресс кезіндегі мінез-құлық. Біз тек фактілер мен көрінетін белгілерге сүйеніп қорытынды жасауды және бұл білімді адамдардың игілігі үшін ұқыпты әрі этикалық түрде қолдануды үйретеміз.", "Profiling is a scientifically grounded system of observation, tested in practice: facial expressions, gestures, voice, behaviour under stress. We teach you to draw conclusions only from facts and visible signals, and to apply this knowledge carefully and ethically, for the good of people."),
  },

  exclusive: {
    title: t("Что есть только в PRIDEX", "Тек PRIDEX-те бар мүмкіндіктер", "What you will find only at PRIDEX"),
    /** The icon of a card is picked by its position, so the list has a fixed length. */
    items: [
      {
        title: t("Авторские пособия", "Авторлық оқу құралдары", "Original study guides"),
        text: t("Собственная методика: пособия созданы специально для нашего обучения.", "Өзіндік әдістеме: оқу құралдары біздің оқытуға арнайы жасалған.", "Our own methodology: the guides are created specifically for our training."),
        button: noLink,
      },
      {
        title: t("Малые группы", "Шағын топтар", "Small groups"),
        text: t("Преподаватель видит каждого ученика и разбирает его ошибки.", "Оқытушы әр оқушыны көріп, оның қателерін талдайды.", "The teacher sees every student and goes through their mistakes."),
        button: noLink,
      },
      {
        title: t("Profiling Battle", "Profiling Battle", "Profiling Battle"),
        text: t("Бесплатная практика для выпускников: новое задание каждую неделю.", "Түлектерге арналған тегін практика: апта сайын жаңа тапсырма.", "Free practice for graduates: a new task every week."),
        button: noLink,
      },
      {
        title: t("Telegram «Феномен лжи»", "«Феномен лжи» Telegram арнасы", "“The Phenomenon of Lying” on Telegram"),
        text: t("Открытый канал с полезными разборами и практикой наблюдения.", "Пайдалы талдаулар мен бақылау практикасы бар ашық арна.", "An open channel with useful breakdowns and observation practice."),
        // TODO: вставить ссылку на канал «Феномен лжи» вместо "#"
        button: { label: t("Подписаться", "Жазылу", "Subscribe"), href: "#" },
      },
      {
        title: t("Отобранные преподаватели", "Іріктелген оқытушылар", "Selected teachers"),
        text: t("Профайлеры-практики со специальной подготовкой и строгим отбором.", "Арнайы дайындықтан және қатаң іріктеуден өткен практик профайлерлер.", "Practising profilers with special training who have passed a strict selection."),
        button: noLink,
      },
      {
        title: t("Статусная команда", "Мәртебелі команда", "A high-profile team"),
        text: t("Эксперты, которым доверяют частные клиенты, компании и госструктуры.", "Жеке клиенттер, компаниялар мен мемлекеттік құрылымдар сенетін сарапшылар.", "Experts trusted by private clients, companies and government bodies."),
        button: noLink,
      },
    ],
  },

  founder: {
    title: t(
      "Основатель международной школы профайлинга PrideX",
      "PrideX халықаралық профайлинг мектебінің негізін қалаушы",
      "Founder of the PrideX International School of Profiling",
    ),
    name: t("Алина Жагулова", "Алина Жагулова", "Alina Zhagulova"),
    roles: t(
      "Профайлер-верификатор, поведенческий аналитик, международный коуч, писатель.",
      "Профайлер-верификатор, мінез-құлық аналитигі, халықаралық коуч, жазушы.",
      "Profiler-verifier, behavioural analyst, international coach, writer.",
    ),
    /** Four highlighted facts; `value` is the big figure (empty → an icon is shown instead). */
    stats: [
      { value: "15+", label: t("лет практического опыта", "жылдық практикалық тәжірибе", "years of practical experience") },
      { value: "", label: t("Основатель международной школы PrideX", "PrideX халықаралық мектебінің негізін қалаушы", "Founder of the PrideX international school") },
      { value: "", label: t("Автор книг и образовательных методик", "Кітаптар мен білім беру әдістемелерінің авторы", "Author of books and educational methods") },
      { value: "", label: t("Международная экспертная деятельность", "Халықаралық сараптамалық қызмет", "International expert activity") },
    ],
    education: {
      title: t("Образование", "Білім", "Education"),
      items: [
        t("Медицинское образование.", "Медициналық білім.", "Medical education."),
        t("Государственное и местное управление.", "Мемлекеттік және жергілікті басқару.", "Public and local administration."),
        t("Магистратура по психологии.", "Психология бойынша магистратура.", "Master's degree in psychology."),
        t("Международный профессиональный коучинг: Fowler International Academy (USA).", "Халықаралық кәсіби коучинг: Fowler International Academy (USA).", "International professional coaching: Fowler International Academy (USA)."),
        t("Дополнительное образование в области профайлинга, психодиагностики, психотерапии и психологического консультирования.", "Профайлинг, психодиагностика, психотерапия және психологиялық кеңес беру саласындағы қосымша білім.", "Further education in profiling, psychodiagnostics, psychotherapy and psychological counselling."),
      ],
    },
    qualifications: {
      title: t("Международные квалификации и сертификация", "Халықаралық біліктілік және сертификаттау", "International qualifications and certification"),
      items: [
        t("Международный диплом MBA Practical Psychology & Consulting Practice.", "MBA Practical Psychology & Consulting Practice халықаралық дипломы.", "International MBA diploma in Practical Psychology & Consulting Practice."),
        t("Международная квалификация Expert X.", "Expert X халықаралық біліктілігі.", "International qualification Expert X."),
        t("Open European Academy of Economics & Politics (Прага, Чехия).", "Open European Academy of Economics & Politics (Прага, Чехия).", "Open European Academy of Economics & Politics (Prague, Czech Republic)."),
        t("Международный профессиональный коуч: Fowler International Academy (USA).", "Халықаралық кәсіби коуч: Fowler International Academy (USA).", "International professional coach: Fowler International Academy (USA)."),
        t("Сертификация системы менеджмента качества ISO 9001:2015.", "ISO 9001:2015 сапа менеджменті жүйесін сертификаттау.", "Certification of the quality management system ISO 9001:2015."),
        t("Сертификация образовательных программ по профайлингу, поведенческой аналитике, верификации информации и невербальной коммуникации.", "Профайлинг, мінез-құлық аналитикасы, ақпаратты верификациялау және вербалды емес коммуникация бойынша білім беру бағдарламаларын сертификаттау.", "Certification of educational programs in profiling, behavioural analytics, information verification and non-verbal communication."),
        t("Специализированные образовательные программы для государственных органов, правоохранительных структур и служб безопасности.", "Мемлекеттік органдарға, құқық қорғау құрылымдары мен қауіпсіздік қызметтеріне арналған мамандандырылған білім беру бағдарламалары.", "Specialised educational programs for government bodies, law-enforcement agencies and security services."),
      ],
    },
    experience: {
      title: t("Профессиональный опыт", "Кәсіби тәжірибе", "Professional experience"),
      items: [
        t("Более 15 лет практической деятельности в области профайлинга и поведенческой аналитики.", "Профайлинг және мінез-құлық аналитикасы саласында 15 жылдан астам практикалық қызмет.", "More than 15 years of practical work in profiling and behavioural analytics."),
        t("Основатель международной школы профайлинга PrideX.", "PrideX халықаралық профайлинг мектебінің негізін қалаушы.", "Founder of the PrideX international school of profiling."),
        t("Автор образовательных программ и методик по профайлингу и верификации информации.", "Профайлинг және ақпаратты верификациялау бойынша білім беру бағдарламалары мен әдістемелерінің авторы.", "Author of educational programs and methods in profiling and information verification."),
        t("Подготовка специалистов государственных структур, служб безопасности, руководителей и предпринимателей.", "Мемлекеттік құрылымдардың, қауіпсіздік қызметтерінің мамандарын, басшылар мен кәсіпкерлерді даярлау.", "Training of specialists from government bodies and security services, executives and entrepreneurs."),
        t("Спикер международных конференций, форумов и образовательных мероприятий.", "Халықаралық конференциялардың, форумдардың және білім беру іс-шараларының спикері.", "Speaker at international conferences, forums and educational events."),
        t("Проведение корпоративных обучений, индивидуальных консультаций и экспертных разборов.", "Корпоративтік оқыту, жеке кеңестер және сараптамалық талдаулар өткізу.", "Corporate training, individual consultations and expert case reviews."),
      ],
    },
    awards: {
      title: t("Награды и достижения", "Марапаттар мен жетістіктер", "Awards and achievements"),
      items: [
        t("People Awards: TOP профайлер-верификатор.", "People Awards: TOP профайлер-верификатор.", "People Awards: TOP profiler-verifier."),
        t("Международная экспертная и образовательная деятельность.", "Халықаралық сараптамалық және білім беру қызметі.", "International expert and educational activity."),
        t("Авторские методики и образовательные материалы.", "Авторлық әдістемелер мен білім беру материалдары.", "Original methods and educational materials."),
        t("Благодарственные письма и награды от организаций и государственных структур.", "Ұйымдар мен мемлекеттік құрылымдардың алғыс хаттары мен марапаттары.", "Letters of gratitude and awards from organisations and government bodies."),
      ],
    },
    books: {
      title: t("Автор книг", "Кітаптар авторы", "Author of books"),
      items: [
        t("Трилогия «Нимфина»", "«Нимфина» трилогиясы", "The “Nimfina” trilogy"),
        t("«Милэй: путешественница во времени»", "«Милэй: уақытта саяхаттаушы»", "“Milei: a Time Traveller”"),
        t("«У лжи много лиц»", "«Өтіріктің жүзі көп»", "“Lies Have Many Faces”"),
        t("«Невербальные жесты»", "«Вербалды емес ым-ишаралар»", "“Non-verbal Gestures”"),
        t("«Не смотри. Наблюдай»", "«Қарама. Бақыла»", "“Don't Look. Observe”"),
        t("Автор специализированных методических пособий по профайлингу.", "Профайлинг бойынша мамандандырылған әдістемелік құралдардың авторы.", "Author of specialised methodological guides on profiling."),
      ],
    },
    skills: {
      title: t("Профессиональная специализация", "Кәсіби мамандану", "Professional specialisation"),
      items: [
        t("Профайлинг", "Профайлинг", "Profiling"),
        t("Верификация информации", "Ақпаратты верификациялау", "Information verification"),
        t("Поведенческая аналитика", "Мінез-құлық аналитикасы", "Behavioural analytics"),
        t("Психотипы и архетипы личности", "Тұлғаның психотиптері мен архетиптері", "Personality psychotypes and archetypes"),
        t("Метапрограммный профиль", "Метабағдарламалық профиль", "Metaprogram profile"),
        t("Невербальная коммуникация", "Вербалды емес коммуникация", "Non-verbal communication"),
        t("Психодиагностика", "Психодиагностика", "Psychodiagnostics"),
        t("Кадровый профайлинг", "Кадрлық профайлинг", "HR profiling"),
        t("Анализ мотивов и ценностей человека", "Адамның уәждері мен құндылықтарын талдау", "Analysis of a person's motives and values"),
        t("Переговоры высокой сложности", "Жоғары күрделіліктегі келіссөздер", "High-complexity negotiations"),
      ],
    },
    mission: {
      eyebrow: t("Профессиональная миссия", "Кәсіби миссия", "Professional mission"),
      quote: t(
        "Обучать людей не просто смотреть, а наблюдать, анализировать и глубже понимать человеческое поведение",
        "Адамдарды жай қарауды емес, бақылауды, талдауды және адамның мінез-құлқын тереңірек түсінуді үйрету",
        "To teach people not just to look, but to observe, analyse and understand human behaviour more deeply",
      ),
    },
    p1: t(
      "Алина Жагулова - основатель школы профайлинга PrideX и автор образовательной методологии школы.",
      "Алина Жагулова - PrideX профайлинг мектебінің негізін қалаушы және мектептің білім беру әдіснамасының авторы.",
      "Alina Zhagulova is the founder of the PrideX School of Profiling and the author of the school's educational methodology.",
    ),
    p2: t(
      "PrideX создана для системного изучения профайлинга, развития наблюдательности, аналитического мышления и практических навыков работы с поведенческой информацией.",
      "PrideX профайлингті жүйелі зерттеуге, бақылағыштықты, аналитикалық ойлауды және мінез-құлық ақпаратымен жұмыс істеудің практикалық дағдыларын дамытуға арналған.",
      "PrideX was created for the systematic study of profiling and for developing observation, analytical thinking and the practical skills of working with behavioural information.",
    ),
    button: t("Instagram основателя", "Негізін қалаушының Instagram-ы", "Founder's Instagram"),
    buttonHref: "https://www.instagram.com/alina_zhagulova/",
    photo: "/home/img/founder-2.webp",
    photoAlt: t(
      "Алина Жагулова, основатель школы профайлинга PrideX",
      "Алина Жагулова, PrideX профайлинг мектебінің негізін қалаушы",
      "Alina Zhagulova, founder of the PrideX School of Profiling",
    ),
  },

  programs: {
    eyebrow: t("Направления обучения", "Оқу бағыттары", "Areas of study"),
    title: t("Образовательная система PrideX", "PrideX білім беру жүйесі", "The PrideX educational system"),
    text: t(
      "Выберите направление - от базовых ступеней до отдельных тем и корпоративных программ.",
      "Бағытты таңдаңыз - базалық кезеңдерден жеке тақырыптар мен корпоративтік бағдарламаларға дейін.",
      "Choose a direction - from the basic levels to individual topics and corporate programs.",
    ),
    aside: t(
      "10 направлений · единая система",
      "10 бағыт · бірыңғай жүйе",
      "10 directions · one system",
    ),
    listAria: t("Направления обучения", "Оқу бағыттары", "Areas of study"),
    about: t("О программе", "Бағдарлама туралы", "About the program"),
    aboutHref: "#streams",
    dates: t("Ближайшие даты", "Жақын күндер", "Upcoming dates"),
    datesHref: "#streams",
    items: [
      {
        title: t("1 ступень «Рентген»", "1-кезең «Рентген»", "Level 1 “X-Ray”"),
        tag: t("Базовая система", "Базалық жүйе", "Core system"),
        panelTitle: t("«Рентген»", "«Рентген»", "“X-Ray”"),
        description: t(
          "Наблюдать за человеком, определять его базовое поведение и замечать изменения в стрессе.",
          "Адамды бақылау, оның базалық мінез-құлқын анықтау және стресс кезіндегі өзгерістерді байқау.",
          "Observe a person, identify their baseline behaviour and notice changes under stress.",
        ),
        facts: [
          fact(L.result, t("Понимание людей в переговорах, найме, продажах и личной жизни.", "Келіссөздерде, жұмысқа қабылдауда, сатылымда және жеке өмірде адамдарды түсіну.", "Understanding people in negotiations, hiring, sales and personal life.")),
          fact(L.format, t("Онлайн 3 месяца или офлайн 3 дня", "Онлайн 3 ай немесе офлайн 3 күн", "Online for 3 months or offline for 3 days")),
          fact(L.language, t("RU, KZ", "RU, KZ", "RU, KZ")),
          fact(L.teachers, T.alina_zauresh_zhannet_zhandos),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("2 ступень «Фокус языка»", "2-кезең «Тіл фокусы»", "Level 2 “Language Focus”"),
        tag: t("Речевой анализ", "Сөйлеу талдауы", "Speech analysis"),
        panelTitle: t("", "", ""),
        description: t(
          "Анализировать речь: что человек говорит, как и о чём умалчивает.",
          "Сөйлеуді талдау: адамның не айтатыны, қалай айтатыны және нені айтпай қалатыны.",
          "Analyse speech: what a person says, how they say it and what they leave unsaid.",
        ),
        facts: [
          fact(L.result, t("Более точная проверка информации в разговоре и интервью.", "Әңгіме мен сұхбат барысында ақпаратты нақтырақ тексеру.", "More accurate fact-checking in conversations and interviews.")),
          fact(L.format, t("Офлайн 2 дня или онлайн", "Офлайн 2 күн немесе онлайн", "Offline for 2 days or online")),
          fact(L.language, t("RU", "RU", "RU")),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("3 ступень «Консультативный профайлинг»", "3-кезең «Консультативтік профайлинг»", "Level 3 “Consulting Profiling”"),
        tag: t("Профессиональное применение", "Кәсіби қолдану", "Professional use"),
        panelTitle: t("", "", ""),
        description: t(
          "Проводить консультации и HR-профайлинг по методике школы.",
          "Мектеп әдістемесі бойынша кеңес беру және HR-профайлинг жүргізу.",
          "Run consultations and HR profiling using the school's methodology.",
        ),
        facts: [
          fact(L.result, t("Работа с клиентами и компаниями как практикующий профайлер.", "Тәжірибелі профайлер ретінде клиенттермен және компаниялармен жұмыс істеу.", "Working with clients and companies as a practising profiler.")),
          fact(L.forWhom, t("Выпускники 1 и 2 ступени", "1 және 2-кезең түлектері", "Graduates of Levels 1 and 2")),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Практика профайлинга", "Профайлинг практикасы", "Profiling practice"),
        tag: t("Практический интенсив", "Практикалық интенсив", "Practical intensive"),
        panelTitle: t("", "", ""),
        description: t(
          "Наблюдение в городе, видеоразборы, работа с незнакомыми людьми.",
          "Қалада бақылау, бейнеталлаулар, бейтаныс адамдармен жұмыс.",
          "Observation in the city, video analysis, working with strangers.",
        ),
        facts: [
          fact(L.result, t("Уверенный навык после теории.", "Теориядан кейінгі сенімді дағды.", "A confident skill after the theory.")),
          fact(L.forWhom, t("Выпускники", "Түлектер", "Graduates")),
          fact(L.format, t("Офлайн 3 дня и онлайн-практика", "Офлайн 3 күн және онлайн-практика", "Offline for 3 days plus online practice")),
          fact(L.teachers, T.aigul_zhannet),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Курс «Архетипы»", "«Архетиптер» курсы", "“Archetypes” course"),
        tag: t("Типология личности", "Тұлға типологиясы", "Personality types"),
        panelTitle: t("«Архетипы»", "«Архетиптер»", "“Archetypes”"),
        description: t(
          "16 архетипов: сильные и слабые стороны и как ими управлять.",
          "16 архетип: күшті және әлсіз жақтары және оларды қалай басқаруға болады.",
          "16 archetypes: strengths, weaknesses and how to manage them.",
        ),
        facts: [
          fact(L.result, t("Понимание мотивов и реакций людей и своих собственных.", "Адамдардың және өзіңіздің уәждеріңіз бен реакцияларыңызды түсіну.", "Understanding the motives and reactions of other people and your own.")),
          fact(L.teachers, T.zhannet_aigul),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Консультации и разборы", "Консультациялар және талдаулар", "Consultations and case reviews"),
        tag: t("Индивидуально", "Жеке", "One-to-one"),
        panelTitle: t("", "", ""),
        description: t(
          "Личная консультация профайлера, разбор ситуации, переговоров или видео.",
          "Профайлердің жеке кеңесі, жағдайды, келіссөздерді немесе бейнені талдау.",
          "A personal consultation with a profiler and a review of a situation, a negotiation or a video.",
        ),
        facts: [
          fact(L.format, t("Онлайн или офлайн, 1,5 часа", "Онлайн немесе офлайн, 1,5 сағат", "Online or offline, 1.5 hours")),
          fact(L.teachers, T.alina_aigul_zhannet),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Ретриты", "Ретриттер", "Retreats"),
        tag: t("Погружение", "Терең сүңгу", "Immersion"),
        panelTitle: t("", "", ""),
        description: t(
          "Погружение в профайлинг в небольшой группе с основателем школы.",
          "Мектеп негізін қалаушымен бірге шағын топта профайлингке терең сүңгу.",
          "Immersion in profiling in a small group with the founder of the school.",
        ),
        facts: [
          fact(L.format, t("Офлайн, 2 дня", "Офлайн, 2 күн", "Offline, 2 days")),
          fact(L.cities, t("Алматы, Астана", "Алматы, Астана", "Almaty, Astana")),
          fact(L.teacher, T.alina),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Невербальные жесты", "Вербалды емес жестер", "Non-verbal gestures"),
        tag: t("Отдельная тема", "Жеке тақырып", "Standalone topic"),
        panelTitle: t("", "", ""),
        description: t(
          "Читать жесты, позы и мимику.",
          "Жесттерді, қалыптар мен мимиканы оқи білу.",
          "Read gestures, postures and facial expressions.",
        ),
        facts: [
          fact(L.result, t("Понимание того, что человек чувствует, но не говорит.", "Адамның не сезінетінін, бірақ айтпайтынын түсіну.", "Understanding what a person feels but does not say.")),
          fact(L.format, t("Онлайн и офлайн", "Онлайн және офлайн", "Online and offline")),
          fact(L.teacher, T.alina),
        ],
        primary: noLink,
        secondary: noLink,
      },
      {
        title: t("Онлайн-курс «Феномен лжи»", "«Өтірік феномені» онлайн-курсы", "Online course “The Phenomenon of Lies”"),
        tag: t("Специальный курс", "Арнайы курс", "Special course"),
        panelTitle: t("", "", ""),
        description: t(
          "От основ наблюдения до признаков неискренности.",
          "Бақылау негіздерінен жасандылық белгілеріне дейін.",
          "From the basics of observation to the signs of insincerity.",
        ),
        facts: [
          fact(L.format, t("Онлайн, 56 уроков в своём темпе", "Онлайн, өз қарқынымен 56 сабақ", "Online, 56 lessons at your own pace")),
          fact(L.teacher, T.alina),
        ],
        primary: { label: t("Приобрести курс", "Курсты сатып алу", "Buy the course"), href: "#consultation" },
        secondary: { label: t("Узнать свой психотип", "Өз психотипіңізді білу", "Find out your psychotype"), href: "#consultation" },
      },
      {
        title: t("Корпоративное обучение", "Корпоративтік оқыту", "Corporate training"),
        tag: t("Для бизнеса", "Бизнеске арналған", "For business"),
        panelTitle: t("", "", ""),
        description: t(
          "Программа под задачи компании: найм, переговоры, безопасность, работа с клиентами.",
          "Компания міндеттеріне арналған бағдарлама: жұмысқа қабылдау, келіссөздер, қауіпсіздік, клиенттермен жұмыс.",
          "A program built around the company's goals: hiring, negotiations, security, client work.",
        ),
        facts: [
          fact(L.format, t("Офлайн или онлайн", "Офлайн немесе онлайн", "Offline or online")),
          fact(L.language, t("RU, KZ, EN", "RU, KZ, EN", "RU, KZ, EN")),
        ],
        primary: noLink,
        secondary: noLink,
      },
    ],
    kazakh: {
      eyebrow: t("Отдельное направление", "Жеке бағыт", "A separate track"),
      title: t("Обучение на казахском языке", "Қазақ тілінде оқыту", "Training in Kazakh"),
      text: t(
        "Образовательные программы PrideX на казахском языке - с сохранением методологии, практических заданий и обратной связи.",
        "PrideX білім беру бағдарламалары қазақ тілінде - әдіснаманы, практикалық тапсырмаларды және кері байланысты сақтай отырып.",
        "PrideX educational programs in Kazakh - keeping the methodology, the practical assignments and the feedback.",
      ),
      button: t("Узнать подробнее", "Толығырақ білу", "Learn more"),
      link: "https://wa.me/77782222243",
    },
  },

  teachers: {
    title: t("Преподаватели PrideX", "PrideX оқытушылары", "PrideX teachers"),
    subtitle: t(
      "Специалисты, сопровождающие учеников в освоении образовательных программ школы",
      "Мектептің білім беру бағдарламаларын меңгеруде оқушыларды сүйемелдейтін мамандар",
      "Specialists who guide students through the school's educational programs",
    ),
    items: [
      {
        name: t("Айгуль Нарен", "Айгуль Нарен", "Aigul Naren"),
        photo: "/home/img/teacher-1.webp",
        position: "top",
        lead: t(
          "Руководитель школы профайлинга PRIDEX, практикующий профайлер, ведёт практику по профайлингу.",
          "PRIDEX профайлинг мектебінің басшысы, тәжірибелі профайлер, профайлинг бойынша практиканы жүргізеді.",
          "Head of the PRIDEX School of Profiling, a practising profiler who leads the profiling practice.",
        ),
        points: [
          t("Два высших юридических образования", "Екі заң жоғары білімі", "Two higher education degrees in law"),
          t("Бывший сотрудник прокуратуры", "Прокуратураның бұрынғы қызметкері", "Former prosecutor's office employee"),
          t("Более 10 лет на руководящих должностях", "10 жылдан астам басшылық лауазымдарда", "More than 10 years in management positions"),
          t(
            "Эксперт в сложных переговорах и урегулировании конфликтов",
            "Күрделі келіссөздер мен жанжалдарды шешу бойынша сарапшы",
            "Expert in complex negotiations and conflict resolution",
          ),
          t(
            "Стратегическое и операционное управление, управление персоналом и построение команд",
            "Стратегиялық және операциялық басқару, персоналды басқару және команда құру",
            "Strategic and operational management, people management and team building",
          ),
        ],
      },
      {
        name: t("Зауреш Смагулова", "Зауреш Смагулова", "Zauresh Smagulova"),
        photo: "/home/img/teacher-2.webp",
        position: "top",
        lead: t(
          "Сертифицированный практикующий профайлер.",
          "Сертификатталған тәжірибелі профайлер.",
          "Certified practising profiler.",
        ),
        points: [
          t(
            "Кандидат медицинских наук, MD MBA, ассоциированный профессор",
            "Медицина ғылымдарының кандидаты, MD MBA, қауымдастырылған профессор",
            "Candidate of Medical Sciences, MD MBA, associate professor",
          ),
          t(
            "Профессор кафедры инфекционных болезней и фтизиатрии НАО «Медицинский университет Астана», заведующая кафедрой",
            "«Астана медицина университеті» КЕАҚ жұқпалы аурулар және фтизиатрия кафедрасының профессоры, кафедра меңгерушісі",
            "Professor of the Department of Infectious Diseases and Phthisiology at Astana Medical University, head of the department",
          ),
          t(
            "Главный научный сотрудник НИИ респираторной медицины",
            "Респираторлық медицина ғылыми-зерттеу институтының бас ғылыми қызметкері",
            "Chief research fellow at the Research Institute of Respiratory Medicine",
          ),
          t(
            "Врач-инфекционист высшей категории, стаж 26 лет",
            "Жоғары санатты инфекционист дәрігер, 26 жылдық тәжірибе",
            "Top-category infectious disease physician with 26 years of experience",
          ),
          t(
            "Государственная награда: орден «Парасат»",
            "Мемлекеттік наградасы: «Парасат» ордені",
            "State award: the Order of Parasat",
          ),
        ],
      },
      {
        name: t("Жаннет Цой", "Жаннет Цой", "Zhannet Tsoi"),
        photo: "/home/img/teacher-3.webp",
        position: "center",
        lead: t(
          "Профайлер, сертифицированный практикующий коуч.",
          "Профайлер, сертификатталған тәжірибелі коуч.",
          "Profiler and certified practising coach.",
        ),
        points: [
          t(
            "Опыт 7 лет, 10 000 женщин в практике",
            "7 жылдық тәжірибе, практикасында 10 000 әйел",
            "7 years of experience, 10,000 women in practice",
          ),
          t(
            "Эксперт по реализации целей и раскрытию потенциала",
            "Мақсаттарды орындау және әлеуетті ашу бойынша сарапшы",
            "Expert in achieving goals and unlocking potential",
          ),
          t(
            "Специализация: уверенность в себе и личностная трансформация",
            "Мамандануы: өзіне сенімділік және тұлғалық трансформация",
            "Specialisation: self-confidence and personal transformation",
          ),
          t(
            "Работает с женщинами Казахстана и стран СНГ, подход «Тело, Душа, Разум»",
            "Қазақстан мен ТМД елдерінің әйелдерімен жұмыс істейді, «Дене, Жан, Ақыл» тәсілі",
            "Works with women from Kazakhstan and the CIS countries, using the “Body, Soul, Mind” approach",
          ),
        ],
      },
      {
        name: t("Жандос Куандыков", "Жандос Куандыков", "Zhandos Kuandykov"),
        photo: "/home/img/teacher-4.webp",
        position: "center",
        lead: t(
          "Практикующий профайлер, преподаватель профайлинга на казахском языке.",
          "Тәжірибелі профайлер, профайлинг бойынша қазақ тілінде сабақ беретін оқытушы.",
          "Practising profiler and teacher of profiling in the Kazakh language.",
        ),
        points: [
          t(
            "Выпускник школы PRIDEX с международным сертификатом",
            "Халықаралық сертификаты бар PRIDEX мектебінің түлегі",
            "Graduate of the PRIDEX school with an international certificate",
          ),
          t(
            "Бывший капитан команды, игрок юношеской сборной Казахстана U-17",
            "Команданың бұрынғы капитаны, Қазақстанның U-17 жасөспірімдер құрамасының ойыншысы",
            "Former team captain, player of the Kazakhstan U-17 youth national team",
          ),
        ],
      },
    ],
  },

  streams: {
    title: t("Выберите ближайший поток", "Жақын ағынды таңдаңыз", "Choose the next intake"),
    seats: t("Количество мест ограничено", "Орын саны шектеулі", "Places are limited"),
    apply: t("Записаться", "Жазылу", "Sign up"),
    /** {name} is replaced with the intake title; the button opens WhatsApp with this text typed in. */
    message: t(
      "Здравствуйте, меня интересует ближайший поток: «{name}»!",
      "Сәлеметсіз бе, мені жақын арада басталатын ағын қызықтырады: «{name}»!",
      "Hello, I am interested in the next intake: “{name}”!",
    ),
    items: [
      {
        title: t("Невербальные жесты", "Вербалды емес жестер", "Non-verbal gestures"),
        mode: t("Онлайн", "Онлайн", "Online"),
        details: t(
          "24.01.2027 с 13:00 по времени Астаны",
          "24.01.2027, Астана уақыты бойынша 13:00-ден",
          "24.01.2027 from 13:00 Astana time",
        ),
        status: t("Набор открыт", "Қабылдау ашық", "Enrolment open"),
        seats: true,
      },
      {
        title: t("Невербальные жесты", "Вербалды емес жестер", "Non-verbal gestures"),
        mode: t("Офлайн", "Офлайн", "Offline"),
        details: t(", Астана: 30.01.2027", ", Астана: 30.01.2027", ", Astana: 30.01.2027"),
        status: t("Набор открыт", "Қабылдау ашық", "Enrolment open"),
        seats: true,
      },
      {
        title: t("Заключительный онлайн-поток с Алиной", "Алинамен бірге қорытынды онлайн-ағын", "Final online intake with Alina"),
        mode: t("Онлайн", "Онлайн", "Online"),
        details: t(
          "1 ступень с Алиной: 23.01.2027",
          "Алинамен бірге 1-кезең: 23.01.2027",
          "Level 1 with Alina: 23.01.2027",
        ),
        status: t("Скоро старт", "Жақында басталады", "Starting soon"),
        seats: true,
      },
      {
        title: t("Фокус языка", "Тіл фокусы", "Language Focus"),
        mode: t("Офлайн", "Офлайн", "Offline"),
        details: t(
          "2 ступень «Фокус языка», Астана: 06-07.02.2027",
          "2-кезең «Тіл фокусы», Астана: 06-07.02.2027",
          "Level 2 “Language Focus”, Astana: 06-07.02.2027",
        ),
        status: t("Лист ожидания", "Күту тізімі", "Waiting list"),
        seats: true,
      },
      {
        title: t("Ретрит", "Ретрит", "Retreat"),
        mode: t("Офлайн", "Офлайн", "Offline"),
        details: t("Алматы: 27-28.03.2027", "Алматы: 27-28.03.2027", "Almaty: 27-28.03.2027"),
        status: t("Набор открыт", "Қабылдау ашық", "Enrolment open"),
        seats: true,
      },
    ],
  },

  stories: {
    title: t("Опыт учеников PrideX", "PrideX оқушыларының тәжірибесі", "PrideX student stories"),
    watch: t("Смотреть отзыв:", "Пікірді көру:", "Watch the review:"),
    dialog: t("Видеоотзыв:", "Бейнепікір:", "Video review:"),
    close: t("Закрыть видео", "Бейнені жабу", "Close video"),
    prev: t("Предыдущий отзыв", "Алдыңғы пікір", "Previous review"),
    next: t("Следующий отзыв", "Келесі пікір", "Next review"),
    soon: t("Видео отзыва скоро появится", "Пікір бейнесі жақында шығады", "The video review is coming soon"),
    /** `video`: file uploaded in the admin (/media/site/…); one video for all languages. */
    items: [
      {
        name: t("Карима", "Карима", "Karima"),
        role: t("Фудблогер, 1 ступень «Рентген»", "Фудблогер, 1-кезең «Рентген»", "Food blogger, Level 1 “X-Ray”"),
        img: "/home/img/story-1.webp",
        video: "",
      },
      {
        name: t("Динара", "Динара", "Dinara"),
        role: t("Руководитель в банке", "Банктегі басшы", "Bank manager"),
        img: "/home/img/story-2.webp",
        video: "",
      },
      {
        name: t("Томирис", "Томирис", "Tomiris"),
        role: t(
          "Владелица турагентства, 1 ступень «Рентген»",
          "Туристік агенттік иесі, 1-кезең «Рентген»",
          "Travel agency owner, Level 1 “X-Ray”",
        ),
        img: "/home/img/story-3.webp",
        video: "",
      },
      {
        name: t("Алина", "Алина", "Alina"),
        role: t(
          "Врач-рентгенолог, 1 ступень «Рентген»",
          "Рентгенолог дәрігер, 1-кезең «Рентген»",
          "Radiologist, Level 1 “X-Ray”",
        ),
        img: "/home/img/story-4.webp",
        video: "",
      },
    ],
  },

  certificate: {
    eyebrow: t("Документы по итогам обучения", "Оқу қорытындысы бойынша құжаттар", "Documents after the course"),
    /** A line break (Enter) in the title is shown as a line break on the page. */
    title: t("Подтверждение\nпройденного пути", "Өткен жолдың\nрастамасы", "Confirmation\nof the path completed"),
    text: t(
      "По окончании обучения вы получаете международный сертификат стандарта ISO и удостоверение профайлера.",
      "Оқуды аяқтағаннан кейін сіз ISO стандартындағы халықаралық сертификат пен профайлер куәлігін аласыз.",
      "When you finish the training you receive an international ISO-standard certificate and a profiler ID.",
    ),
    points: [
      t(
        "Международный сертификат стандарта ISO",
        "ISO стандартындағы халықаралық сертификат",
        "International ISO-standard certificate",
      ),
      t("Удостоверение профайлера", "Профайлер куәлігі", "Profiler ID"),
    ],
    image: "/home/img/certificate-v2.webp",
    partnersTitle: t("Партнеры", "Серіктестер", "Partners"),
    partnerAlt: t("Логотип партнёра", "Серіктес логотипі", "Partner logo"),
    partners: [
      { image: "/home/img/partner-0.webp" },
      { image: "/home/img/partner-2.webp" },
      { image: "/home/img/partner-1.webp" },
      { image: "/home/img/partner-3.webp" },
      { image: "/home/img/partner-4.webp" },
      { image: "/home/img/partner-6.webp" },
    ],
  },

  faq: {
    title: t("Вопросы и ответы", "Сұрақтар мен жауаптар", "Questions and answers"),
    /** An item without an answer is shown as a plain line (nothing to expand). */
    items: [
      {
        q: t("Нужно ли специальное образование?", "Арнайы білім қажет пе?", "Do I need a special education?"),
        a: t(
          "Для базовой программы специальное образование не требуется, если иное не предусмотрено правилами приёма.",
          "Базалық бағдарлама үшін, қабылдау ережелерінде өзгеше көзделмесе, арнайы білім талап етілмейді.",
          "No special education is required for the basic program, unless the admission rules state otherwise.",
        ),
      },
      {
        q: t("Можно ли учиться онлайн?", "Онлайн оқуға бола ма?", "Can I study online?"),
        a: t(
          "Да, формат и продолжительность зависят от курса.",
          "Иә, формат пен ұзақтығы курсқа байланысты.",
          "Yes, the format and duration depend on the course.",
        ),
      },
      {
        q: t("С какого возраста принимают?", "Қай жастан бастап қабылдайды?", "From what age do you accept students?"),
        a: t(
          "С 21 года.",
          "21 жастан бастап.",
          "From the age of 21.",
        ),
      },
      {
        q: t("Можно ли начать с практики?", "Практикадан бастауға бола ма?", "Can I start with the practice?"),
        a: t(
          "Допуск зависит от необходимой предварительной подготовки.",
          "Қабылдау қажетті алдын ала дайындыққа байланысты.",
          "Admission depends on the preliminary training required.",
        ),
      },
      {
        q: t("Кто проводит обучение?", "Оқытуды кім жүргізеді?", "Who teaches the courses?"),
        a: t(
          "Алина Жагулова либо преподаватели PrideX в зависимости от программы.",
          "Бағдарламаға байланысты Алина Жагулова немесе PrideX оқытушылары.",
          "Alina Zhagulova or PrideX teachers, depending on the program.",
        ),
      },
      {
        q: t("Какой документ выдаётся?", "Қандай құжат беріледі?", "What document do I receive?"),
        a: t(
          "Зависит от курса и выполнения требований.",
          "Курсқа және талаптардың орындалуына байланысты.",
          "It depends on the course and on meeting the requirements.",
        ),
      },
      {
        q: t("Можно ли оплатить частями?", "Бөліп төлеуге бола ма?", "Can I pay in instalments?"),
        a: t(
          "Условия согласовать с финансовым отделом.",
          "Шарттарды қаржы бөлімімен келісу керек.",
          "The terms are agreed with the finance department.",
        ),
      },
      {
        q: t("Можно ли получить консультацию?", "Кеңес алуға бола ма?", "Can I get a consultation?"),
        a: t(
          "Да, менеджер поможет выбрать формат.",
          "Иә, менеджер форматты таңдауға көмектеседі.",
          "Yes, a manager will help you choose a format.",
        ),
      },
      {
        q: t("Есть ли обучение для компаний?", "Компанияларға арналған оқыту бар ма?", "Do you offer training for companies?"),
        a: t(
          "Да, корпоративные программы рассматриваются индивидуально.",
          "Иә, корпоративтік бағдарламалар жеке қарастырылады.",
          "Yes, corporate programs are considered individually.",
        ),
      },
      {
        q: t("Как записаться?", "Қалай жазылуға болады?", "How do I sign up?"),
        a: t(
          "Выберите программу и оставьте заявку или свяжитесь с менеджером.",
          "Бағдарламаны таңдап, өтінім қалдырыңыз немесе менеджермен байланысыңыз.",
          "Choose a program and leave a request, or contact a manager.",
        ),
      },
    ],
  },

  consultation: {
    title: t(
      "Начните изучать профайлинг с PrideX",
      "Профайлингті PrideX-пен бастаңыз",
      "Start learning profiling with PrideX",
    ),
    text: t(
      "Выберите программу, которая соответствует вашим задачам, и получите консультацию по форматам и условиям обучения.",
      "Міндеттеріңізге сай бағдарламаны таңдап, оқу форматтары мен шарттары бойынша кеңес алыңыз.",
      "Choose the program that fits your goals and get advice on the formats and terms of study.",
    ),
    nameLabel: t("Имя", "Аты", "Name"),
    phoneLabel: t("Телефон", "Телефон", "Phone"),
    submit: t("Получить консультацию", "Кеңес алу", "Get a consultation"),
    sending: t("Отправляем…", "Жіберілуде…", "Sending…"),
    successTitle: t("Заявка отправлена", "Өтінім жіберілді", "Request sent"),
    success: t(
      "Спасибо! Сейчас откроется WhatsApp - напишите нам, и мы ответим в ближайшее время.",
      "Рақмет! Қазір WhatsApp ашылады - бізге жазыңыз, біз жақын арада жауап береміз.",
      "Thank you! WhatsApp will open now - message us and we will reply shortly.",
    ),
    whatsappButton: t("Открыть WhatsApp", "WhatsApp ашу", "Open WhatsApp"),
    /** Text typed into WhatsApp after the request is sent; {name} is the visitor name. */
    whatsappMessage: t(
      "Здравствуйте, меня зовут {name}. Хочу получить консультацию по обучению.",
      "Сәлеметсіз бе, менің атым {name}. Оқу бойынша кеңес алғым келеді.",
      "Hello, my name is {name}. I would like a consultation about the training.",
    ),
    errName: t("Укажите имя", "Атыңызды көрсетіңіз", "Enter your name"),
    errPhone: t("Укажите телефон полностью", "Телефонды толық көрсетіңіз", "Enter the full phone number"),
    errLimit: t(
      "Слишком много заявок. Попробуйте позже.",
      "Өтінімдер тым көп. Кейінірек қайталап көріңіз.",
      "Too many requests. Please try again later.",
    ),
  },

  footer: {
    tagline: t(
      "Школа профайлинга. Наблюдение. Анализ. Практика.",
      "Профайлинг мектебі. Бақылау. Талдау. Практика.",
      "School of profiling. Observation. Analysis. Practice.",
    ),
    columns: [
      {
        links: [
          { label: t("О школе", "Мектеп туралы", "About"), href: "#top" },
          { label: t("Основатель", "Негізін қалаушы", "Founder"), href: "#founder" },
          { label: t("Программы", "Бағдарламалар", "Programs"), href: "#programs" },
          { label: t("Преподаватели", "Оқытушылар", "Teachers"), href: "#teachers" },
        ],
      },
      {
        links: [
          { label: t("Практика", "Практика", "Practice"), href: "#streams" },
          { label: t("Отзывы", "Пікірлер", "Reviews"), href: "#reviews" },
          { label: t("Контакты", "Байланыс", "Contacts"), href: "#contacts" },
        ],
      },
    ],
    copyright: t("© 2026 PrideX", "© 2026 PrideX", "© 2026 PrideX"),
    privacy: t("Обработка персональных данных", "Жеке деректерді өңдеу", "Personal data processing"),
    privacyHref: "",
    terms: t("Условия обучения", "Оқу шарттары", "Terms of study"),
    termsHref: "",
  },
};

export type SiteDoc = typeof siteDefaults;
export type SectionKey = keyof SiteDoc;
export const sectionKeys = Object.keys(siteDefaults) as SectionKey[];
