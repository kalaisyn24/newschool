import type { SectionKey } from "./defaults";

/** Sections of the landing page shown in the admin panel, in page order. */
export const sectionMeta: Record<SectionKey, { label: string; hint: string; anchor?: string }> = {
  settings: { label: "Контакты и соцсети", hint: "Телефон, WhatsApp, Telegram, Instagram, YouTube, адрес - в подвале и на кнопках", anchor: "#contacts" },
  meta: { label: "Заголовок вкладки и описание (SEO)", hint: "Что видно во вкладке браузера и в поиске Google" },
  header: { label: "Шапка и меню", hint: "Пункты меню, кнопки «Выбрать программу» и «Войти»", anchor: "#top" },
  hero: { label: "Первый экран", hint: "Заголовок, цитата, кнопки и подписи на кольцах", anchor: "#top" },
  about: { label: "О школе", hint: "Вступление, миссия и идеология после первого экрана", anchor: "#about" },
  exclusive: { label: "Только в PRIDEX", hint: "Шесть карточек с преимуществами школы", anchor: "#exclusive" },
  founder: { label: "Основатель", hint: "Блок про Алину Жагулову: текст и фото", anchor: "#founder" },
  programs: { label: "Программы", hint: "Образовательная система: 9 направлений и баннер про обучение на казахском", anchor: "#programs" },
  teachers: { label: "Преподаватели", hint: "Карточки преподавателей: фото, регалии", anchor: "#teachers" },
  streams: { label: "Ближайшие потоки", hint: "Расписание потоков и статусы набора", anchor: "#streams" },
  stories: { label: "Отзывы учеников", hint: "Карточки с видеоотзывами: загрузите видеофайлы", anchor: "#reviews" },
  certificate: { label: "Сертификаты и партнёры", hint: "Документы по итогам обучения и логотипы партнёров" },
  faq: { label: "Вопросы и ответы", hint: "Вопросы и раскрывающиеся ответы" },
  consultation: { label: "Форма заявки", hint: "Заголовок, подписи полей и сообщения формы «Получить консультацию»", anchor: "#consultation" },
  footer: { label: "Подвал", hint: "Описание, ссылки в колонках, нижняя строка", anchor: "#contacts" },
};

export type FieldMeta = {
  label?: string;
  hint?: string;
  /** multi-line input */
  long?: boolean;
  /** image field: path / URL + upload button */
  image?: boolean;
  /** video field: path / URL + upload button */
  video?: boolean;
  /** the list has a fixed length (no add / remove / reorder) */
  fixed?: boolean;
  /** pick from a list of values */
  options?: { value: string; label: string }[];
  /** for lists of objects: the field (usually a translated text) used as the item title */
  itemTitle?: string;
  /** how to call one item: "направление", "вопрос" … (button «Добавить …») */
  itemName?: string;
  placeholder?: string;
};

/**
 * Admin labels. Key = path in the section without array indices ("programs.items.title").
 * A field without an entry is still editable, it just shows its raw key.
 */
export const fieldMeta: Record<string, FieldMeta> = {
  // settings
  "settings.phone": { label: "Телефон", hint: "Показывается в подвале, ссылка набора считается автоматически", placeholder: "+7 777 000 00 00" },
  "settings.whatsapp": { label: "Ссылка на WhatsApp", hint: "Формат https://wa.me/77782222243 - на неё ведут все кнопки WhatsApp", placeholder: "https://wa.me/7…" },
  "settings.telegram": { label: "Ссылка на Telegram", hint: "Пусто - значок виден, но не кликабелен", placeholder: "https://t.me/…" },
  "settings.instagram": { label: "Ссылка на Instagram", hint: "Пусто - значок виден, но не кликабелен", placeholder: "https://instagram.com/…" },
  "settings.youtube": { label: "Ссылка на YouTube", hint: "Пусто - значок виден, но не кликабелен", placeholder: "https://youtube.com/@…" },
  "settings.email": { label: "E-mail", hint: "Пусто - почта в подвале не показывается", placeholder: "info@…" },
  "settings.address": { label: "Адрес" },
  "settings.whatsappAria": { label: "Подпись плавающей кнопки WhatsApp", hint: "Для экранных дикторов, на экране не видна" },

  // meta
  "meta.title": { label: "Заголовок вкладки браузера" },
  "meta.description": { label: "Описание для поисковиков", long: true },

  // header
  "header.nav": { label: "Пункты меню", itemTitle: "label", itemName: "пункт" },
  "header.nav.label": { label: "Название" },
  "header.nav.href": { label: "Ссылка", hint: "#programs - блок на странице, https://… - другой сайт" },
  "header.chooseProgram": { label: "Кнопка «Выбрать программу»" },
  "header.login": { label: "Кнопка «Войти»" },
  "header.account": { label: "Кнопка «Личный кабинет» (для вошедших)" },
  "header.homeAria": { label: "Подпись логотипа (скрытая)" },
  "header.menuAria": { label: "Подпись меню (скрытая)" },
  "header.openMenu": { label: "Подпись кнопки «Открыть меню» (скрытая)" },
  "header.closeMenu": { label: "Подпись кнопки «Закрыть меню» (скрытая)" },
  "header.languageAria": { label: "Подпись переключателя языка (скрытая)" },

  // hero
  "hero.title1": { label: "Заголовок, строка 1" },
  "hero.title2": { label: "Заголовок, строка 2" },
  "hero.brandFirst": { label: "Бренд в первой строке", hint: "1 - бренд ставится первой строкой (для казахского); пусто - в конце" },
  "hero.brand": { label: "Название бренда (третья строка)", hint: "Не переводится, выделено цветом" },
  "hero.lead": { label: "Вводный текст", long: true },
  "hero.authorBold": { label: "Строка под вводным текстом - жирная часть" },
  "hero.authorText": { label: "Строка под вводным текстом - обычная часть", long: true },
  "hero.quote": { label: "Цитата", hint: "Показывается рукописным шрифтом в кавычках - кавычки ставить не нужно", long: true },
  "hero.consult": { label: "Кнопка «Получить консультацию»", hint: "Ведёт в WhatsApp" },
  "hero.chooseProgram": { label: "Вторая кнопка «Выбрать программу»" },
  "hero.tags": { label: "Подписи на кольцах", fixed: true, itemTitle: "label" },
  "hero.tags.label": { label: "Подпись" },

  // about
  "about.title": { label: "Заголовок" },
  "about.lead": { label: "Вступление", long: true },
  "about.missionTitle": { label: "Миссия: заголовок" },
  "about.mission": { label: "Миссия: текст", long: true },
  "about.ideologyTitle": { label: "Идеология: заголовок" },
  "about.ideology": { label: "Идеология: текст", long: true },

  // exclusive
  "exclusive.title": { label: "Заголовок" },
  "exclusive.items": { label: "Карточки", fixed: true, itemTitle: "title" },
  "exclusive.items.title": { label: "Название" },
  "exclusive.items.text": { label: "Текст", long: true },
  "exclusive.items.button": { label: "Кнопка", hint: "Пусто - карточка без кнопки" },
  "exclusive.items.button.label": { label: "Текст кнопки" },
  "exclusive.items.button.href": { label: "Ссылка кнопки" },

  // founder
  "founder.title": { label: "Заголовок", long: true },
  "founder.p1": { label: "Первый абзац", long: true },
  "founder.p2": { label: "Второй абзац", long: true },
  "founder.button": { label: "Текст кнопки" },
  "founder.buttonHref": { label: "Ссылка кнопки", hint: "#teachers - блок на странице, либо адрес страницы" },
  "founder.photo": { label: "Фото", image: true },
  "founder.photoAlt": { label: "Описание фото (для поисковиков и экранных дикторов)" },
  "founder.name": { label: "Имя" },
  "founder.roles": { label: "Должности", long: true },
  "founder.stats": { label: "Четыре факта под текстом", fixed: true, itemTitle: "label" },
  "founder.stats.value": { label: "Крупная цифра", hint: "Пусто - вместо цифры показывается значок" },
  "founder.stats.label": { label: "Подпись" },
  "founder.education.title": { label: "Образование: заголовок" },
  "founder.education.items": { label: "Образование: пункты", itemName: "пункт" },
  "founder.qualifications.title": { label: "Квалификации: заголовок" },
  "founder.qualifications.items": { label: "Квалификации: пункты", itemName: "пункт" },
  "founder.experience.title": { label: "Опыт: заголовок" },
  "founder.experience.items": { label: "Опыт: пункты", itemName: "пункт" },
  "founder.awards.title": { label: "Награды: заголовок" },
  "founder.awards.items": { label: "Награды: пункты", itemName: "пункт" },
  "founder.books.title": { label: "Книги: заголовок" },
  "founder.books.items": { label: "Книги: карточки", itemName: "книгу" },
  "founder.skills.title": { label: "Специализация: заголовок" },
  "founder.skills.items": { label: "Специализация: направления", itemName: "направление" },
  "founder.mission.eyebrow": { label: "Миссия: надпись над цитатой" },
  "founder.mission.quote": { label: "Миссия: цитата", long: true },

  // programs
  "programs.eyebrow": { label: "Надпись над заголовком" },
  "programs.title": { label: "Заголовок" },
  "programs.text": { label: "Подзаголовок", long: true },
  "programs.aside": { label: "Подпись справа от заголовка" },
  "programs.listAria": { label: "Подпись списка (скрытая)" },
  "programs.about": { label: "Кнопка «О программе»" },
  "programs.aboutHref": { label: "Ссылка кнопки «О программе»" },
  "programs.dates": { label: "Ссылка «Ближайшие даты»" },
  "programs.datesHref": { label: "Куда ведёт «Ближайшие даты»" },
  "programs.items": { label: "Направления обучения", itemTitle: "title", itemName: "направление" },
  "programs.items.title": { label: "Название" },
  "programs.items.tag": { label: "Метка (короткая подпись)" },
  "programs.items.panelTitle": { label: "Крупный заголовок карточки", hint: "Пусто - берётся название" },
  "programs.items.description": { label: "Описание", long: true, hint: "Пусто - описание не показывается" },
  "programs.items.facts": { label: "Подробности (результат, формат, язык, преподаватели…)", itemTitle: "label", itemName: "строку" },
  "programs.items.facts.label": { label: "Название строки", hint: "Например: Результат, Формат, Язык" },
  "programs.items.facts.value": { label: "Значение", long: true },
  "programs.items.primary": { label: "Главная кнопка", hint: "Пусто - стандартная кнопка «О программе»" },
  "programs.items.primary.label": { label: "Текст кнопки" },
  "programs.items.primary.href": { label: "Ссылка кнопки" },
  "programs.items.secondary": { label: "Вторая кнопка", hint: "Пусто - стандартная ссылка «Ближайшие даты»" },
  "programs.items.secondary.label": { label: "Текст кнопки" },
  "programs.items.secondary.href": { label: "Ссылка кнопки" },
  "programs.kazakh.eyebrow": { label: "Баннер «Казахский язык»: надпись над заголовком" },
  "programs.kazakh.title": { label: "Баннер «Казахский язык»: заголовок" },
  "programs.kazakh.text": { label: "Баннер «Казахский язык»: текст", long: true },
  "programs.kazakh.button": { label: "Баннер «Казахский язык»: кнопка" },
  "programs.kazakh.link": { label: "Баннер «Казахский язык»: ссылка кнопки" },

  // teachers
  "teachers.title": { label: "Заголовок" },
  "teachers.subtitle": { label: "Подзаголовок", long: true },
  "teachers.items": { label: "Преподаватели", itemTitle: "name", itemName: "преподавателя" },
  "teachers.items.name": { label: "Имя и фамилия" },
  "teachers.items.photo": { label: "Фото", image: true },
  "teachers.items.position": {
    label: "Как кадрировать фото",
    options: [
      { value: "top", label: "По верху (лицо у верхнего края)" },
      { value: "center", label: "По центру" },
    ],
  },
  "teachers.items.lead": { label: "Должность / кратко о себе", long: true },
  "teachers.items.points": { label: "Регалии и опыт (список)", itemName: "пункт" },

  // streams
  "streams.title": { label: "Заголовок" },
  "streams.seats": { label: "Подпись под названием потока" },
  "streams.apply": { label: "Кнопка «Записаться»" },
  "streams.message": {
    label: "Сообщение в WhatsApp по кнопке «Записаться»",
    long: true,
    hint: "Кнопка сама открывает WhatsApp с этим текстом. {name} заменится названием потока - оставьте его в тексте",
  },
  "streams.items": { label: "Потоки", itemTitle: "title", itemName: "поток" },
  "streams.items.title": { label: "Название" },
  "streams.items.mode": { label: "Формат", hint: "Онлайн / Офлайн - выделено цветом" },
  "streams.items.details": { label: "Дата и детали", hint: "Начинается с запятой - прилипнет к формату («Офлайн, Астана: …»)" },
  "streams.items.status": { label: "Статус набора" },
  "streams.items.seats": { label: "Показывать «Количество мест ограничено»" },

  // stories
  "stories.title": { label: "Заголовок" },
  "stories.watch": { label: "Подпись кнопки Play (скрытая)" },
  "stories.dialog": { label: "Подпись окна с видео (скрытая)" },
  "stories.close": { label: "Подпись кнопки «Закрыть» (скрытая)" },
  "stories.prev": { label: "Подпись стрелки «назад» (скрытая)" },
  "stories.next": { label: "Подпись стрелки «вперёд» (скрытая)" },
  "stories.soon": { label: "Текст, если видео ещё нет" },
  "stories.items": { label: "Ученики", itemTitle: "name", itemName: "отзыв" },
  "stories.items.name": { label: "Имя" },
  "stories.items.role": { label: "Кто он / она", long: true },
  "stories.items.img": { label: "Обложка видео", image: true },
  "stories.items.video": {
    label: "Видео отзыва",
    video: true,
    hint: "Загрузите файл MP4 или WebM до 45 МБ. Одно видео для всех языков",
  },

  // certificate
  "certificate.eyebrow": { label: "Надпись над заголовком" },
  "certificate.title": { label: "Заголовок", long: true, hint: "Enter - перенос строки" },
  "certificate.text": { label: "Текст", long: true },
  "certificate.points": { label: "Документы (список с галочками)", itemName: "документ" },
  "certificate.image": { label: "Изображение сертификата", image: true },
  "certificate.partnersTitle": { label: "Заголовок «Партнеры»" },
  "certificate.partnerAlt": { label: "Описание логотипов (скрытое)" },
  "certificate.partners": { label: "Логотипы партнёров", itemName: "партнёра" },
  "certificate.partners.image": { label: "Логотип", image: true },

  // faq
  "faq.title": { label: "Заголовок" },
  "faq.items": { label: "Вопросы", itemTitle: "q", itemName: "вопрос" },
  "faq.items.q": { label: "Вопрос" },
  "faq.items.a": { label: "Ответ", long: true, hint: "Пусто - вопрос показывается строкой без раскрытия" },

  // consultation
  "consultation.title": { label: "Заголовок", long: true },
  "consultation.text": { label: "Текст", long: true },
  "consultation.nameLabel": { label: "Подпись поля «Имя»" },
  "consultation.phoneLabel": { label: "Подпись поля «Телефон»" },
  "consultation.submit": { label: "Кнопка отправки" },
  "consultation.sending": { label: "Кнопка во время отправки" },
  "consultation.successTitle": { label: "После отправки: заголовок" },
  "consultation.success": { label: "После отправки: текст", long: true },
  "consultation.whatsappButton": { label: "После отправки: кнопка «Открыть WhatsApp»" },
  "consultation.whatsappMessage": {
    label: "После отправки: сообщение в WhatsApp",
    long: true,
    hint: "Клиента автоматически перекидывает в WhatsApp с этим текстом. {name} заменится его именем",
  },
  "consultation.errName": { label: "Ошибка: имя не указано" },
  "consultation.errPhone": { label: "Ошибка: неполный телефон" },
  "consultation.errLimit": { label: "Ошибка: слишком много заявок" },

  // footer
  "footer.tagline": { label: "Описание под логотипом", long: true },
  "footer.columns": { label: "Колонки со ссылками", fixed: true, itemName: "колонку" },
  "footer.columns.links": { label: "Ссылки", itemTitle: "label", itemName: "ссылку" },
  "footer.columns.links.label": { label: "Название" },
  "footer.columns.links.href": { label: "Ссылка" },
  "footer.copyright": { label: "Копирайт" },
  "footer.privacy": { label: "«Обработка персональных данных»: текст" },
  "footer.privacyHref": { label: "«Обработка персональных данных»: ссылка", hint: "Пусто - обычный текст без ссылки" },
  "footer.terms": { label: "«Условия обучения»: текст" },
  "footer.termsHref": { label: "«Условия обучения»: ссылка", hint: "Пусто - обычный текст без ссылки" },
};
