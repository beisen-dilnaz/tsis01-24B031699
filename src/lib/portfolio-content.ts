export const languages = ["en", "ru", "kk"] as const;
export type Language = (typeof languages)[number];

export const sectionIds = [
  "intro",
  "education",
  "subjects",
  "activities",
  "projects",
  "plans",
  "contact",
  "privacy",
] as const;
export type SectionId = (typeof sectionIds)[number];

interface Fact {
  label: string;
  value: string;
}

interface EducationItem {
  period: string;
  title: string;
  location: string;
  description: string;
}

interface Subject {
  title: string;
  description: string;
  skills: string[];
}

interface Activity {
  id: "reading" | "hiking" | "volunteering";
  title: string;
  description: string;
  photoAlt: string;
}

interface Project {
  name: string;
  type: string;
  description: string;
  technologies: string[];
  contributionLabel: string;
  contribution: string;
}

export interface PortfolioContent {
  languageLabel: string;
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  navLabel: string;
  nav: Record<SectionId, string>;
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    photoAlt: string;
    photoCaption: string;
    photoNote: string;
    facts: Fact[];
  };
  education: {
    eyebrow: string;
    title: string;
    description: string;
    items: EducationItem[];
  };
  subjects: {
    eyebrow: string;
    title: string;
    description: string;
    items: Subject[];
  };
  activities: {
    eyebrow: string;
    title: string;
    description: string;
    items: Activity[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    items: Project[];
  };
  plans: {
    eyebrow: string;
    title: string;
    description: string;
    items: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    linkLabel: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    description: string;
    items: string[];
  };
  footer: {
    text: string;
    backToTop: string;
  };
}

export const content: Record<Language, PortfolioContent> = {
  en: {
    languageLabel: "Choose language",
    skipToContent: "Skip to content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    navLabel: "Portfolio sections",
    nav: {
      intro: "Introduction",
      education: "Education",
      subjects: "Subjects",
      activities: "Interests",
      projects: "Projects",
      plans: "Future plans",
      contact: "Contact",
      privacy: "Privacy",
    },
    intro: {
      eyebrow: "Software Engineering · TSIS #01",
      title: "Curious about technology. Grounded in purpose.",
      description:
        "I’m a third-year Information Systems student at KBTU, interested in how technology, software development and business analysis come together to solve useful problems. I value continuous learning and thoughtful, practical work.",
      primaryCta: "Explore my projects",
      secondaryCta: "My education",
      photoAlt: "Students in graduation gowns at a KBTU ceremony",
      photoCaption: "Kazakh-British Technical University",
      photoNote: "Information Systems · Year 3",
      facts: [
        { label: "Student ID", value: "24B031699" },
        { label: "Major", value: "Information Systems" },
        { label: "Year of study", value: "3" },
        { label: "Group", value: "Thu, 14 - 17" },
      ],
    },
    education: {
      eyebrow: "01 / Education",
      title: "A foundation still in the making.",
      description:
        "My education has taken me from Semey to Almaty, shaping both my academic foundation and my interest in information systems.",
      items: [
        {
          period: "2022—2024",
          title: "125 High School",
          location: "Semey",
          description:
            "Completed my school education and developed the study habits that prepared me for university.",
        },
        {
          period: "2024—Present",
          title: "Kazakh-British Technical University",
          location: "Information Systems",
          description:
            "Studying information systems with a growing focus on software engineering, business analysis and data.",
        },
      ],
    },
    subjects: {
      eyebrow: "02 / Academic subjects",
      title: "What I’m learning, and why it matters.",
      description:
        "A selected learning portfolio connecting technical understanding with business thinking and responsible work with data.",
      items: [
        {
          title: "Software Engineering",
          description:
            "Learning how software moves from an idea to a structured, maintainable solution through requirements, design and collaboration.",
          skills: ["Requirements analysis", "System design", "Engineering practices"],
        },
        {
          title: "Business Information Systems",
          description:
            "Exploring how information systems support business processes, organisational decisions and the relationship between people and technology.",
          skills: ["Business processes", "Information systems", "Decision support"],
        },
        {
          title: "Data Collection and Preparation",
          description:
            "Developing a careful approach to gathering, organising and preparing data so that later analysis rests on a reliable foundation.",
          skills: ["Data preparation", "Research methods", "Data quality"],
        },
      ],
    },
    activities: {
      eyebrow: "03 / Interests & activities",
      title: "Life beyond the classroom.",
      description:
        "The interests that help me stay curious, balanced and connected to the people around me.",
      items: [
        {
          id: "reading",
          title: "Reading",
          description:
            "Reading helps me slow down, explore new perspectives and keep learning beyond my coursework.",
          photoAlt: "Bookshelves and book displays inside a bookstore",
        },
        {
          id: "hiking",
          title: "Hiking",
          description:
            "Time outdoors gives me space to reset, appreciate nature and find balance away from screens.",
          photoAlt: "A student group beside a mountain lake",
        },
        {
          id: "volunteering",
          title: "Volunteering",
          description:
            "I value opportunities to contribute, meet people and support initiatives that benefit the community.",
          photoAlt: "A student group gathered at a KBTU welcome event",
        },
      ],
    },
    projects: {
      eyebrow: "04 / Current semester projects",
      title: "Learning through project work.",
      description:
        "These are academic projects I am working on during the current semester. They bring together systems thinking, research and practical collaboration.",
      items: [
        {
          name: "GymFlow",
          type: "Academic project · 01",
          description:
            "A gym booking system that allows users to explore workouts, book sessions, manage bookings and use a digital wallet.",
          technologies: ["Lovable", "Supabase", "PostgreSQL"],
          contributionLabel: "My contribution",
          contribution:
            "Systems analysis, functional requirements, booking business rules and workout rescheduling functionality.",
        },
        {
          name: "CrunchLab",
          type: "Academic project · 02",
          description:
            "A business and market research project focused on freeze-dried strawberry snacks for students.",
          technologies: ["Competitor analysis", "Customer research", "Business planning"],
          contributionLabel: "My contribution",
          contribution: "Data preparation, market analysis and business intelligence.",
        },
      ],
    },
    plans: {
      eyebrow: "05 / Future plans",
      title: "Keep learning. Build with purpose.",
      description:
        "I want to develop a career where technical knowledge, analytical thinking and continuous professional growth reinforce one another.",
      items: [
        "Improve my software development skills through consistent practice.",
        "Develop practical Information Systems knowledge that connects theory with real needs.",
        "Participate in real-world technology projects and collaborative teams.",
        "Explore business analysis and data analytics as areas for future growth.",
        "Continue my professional development with curiosity and discipline.",
      ],
    },
    contact: {
      eyebrow: "06 / Contact",
      title: "Find my work on GitHub.",
      description:
        "My GitHub profile is the best place to follow my coding projects and see how my work develops over time.",
      button: "Visit my GitHub",
      linkLabel: "github.com/beisen-dilnaz",
    },
    privacy: {
      eyebrow: "07 / Privacy",
      title: "Privacy, plainly put.",
      description:
        "This is an academic personal portfolio created to present my education, learning and current projects.",
      items: [
        "No registration or user account is required to browse this website.",
        "The website does not intentionally collect personal information through forms.",
        "It does not use unnecessary tracking or analytics.",
        "Photographs and external resources must be used with appropriate permissions.",
        "Sensitive personal information is not displayed.",
      ],
    },
    footer: {
      text: "Software Engineering · TSIS #01 · Dilnaz Beisenova",
      backToTop: "Back to top",
    },
  },
  ru: {
    languageLabel: "Выберите язык",
    skipToContent: "Перейти к содержанию",
    openMenu: "Открыть меню навигации",
    closeMenu: "Закрыть меню навигации",
    navLabel: "Разделы портфолио",
    nav: {
      intro: "Обо мне",
      education: "Образование",
      subjects: "Дисциплины",
      activities: "Интересы",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты",
      privacy: "Конфиденциальность",
    },
    intro: {
      eyebrow: "Программная инженерия · TSIS #01",
      title: "Интерес к технологиям. Осмысленный подход к учёбе.",
      description:
        "Я студентка третьего курса KBTU по специальности «Информационные системы». Мне интересно, как технологии, разработка программного обеспечения и бизнес-анализ объединяются для решения полезных задач. Я ценю непрерывное обучение и вдумчивый, практичный подход к работе.",
      primaryCta: "Смотреть проекты",
      secondaryCta: "Моё образование",
      photoAlt: "Студенты в выпускных мантиях на церемонии KBTU",
      photoCaption: "Казахстанско-Британский технический университет",
      photoNote: "Информационные системы · 3 курс",
      facts: [
        { label: "ID студента", value: "24B031699" },
        { label: "Специальность", value: "Информационные системы" },
        { label: "Курс", value: "3" },
        { label: "Группа", value: "Thu, 14 - 17" },
      ],
    },
    education: {
      eyebrow: "01 / Образование",
      title: "Основа, которая продолжает формироваться.",
      description:
        "Мой путь от Семея до Алматы формирует не только академическую базу, но и мой интерес к информационным системам.",
      items: [
        {
          period: "2022—2024",
          title: "Средняя школа № 125",
          location: "Семей",
          description:
            "Получила школьное образование и сформировала учебные привычки, которые подготовили меня к университету.",
        },
        {
          period: "2024—настоящее время",
          title: "Казахстанско-Британский технический университет",
          location: "Информационные системы",
          description:
            "Изучаю информационные системы, уделяя особое внимание программной инженерии, бизнес-анализу и данным.",
        },
      ],
    },
    subjects: {
      eyebrow: "02 / Академические дисциплины",
      title: "Что я изучаю и почему это важно.",
      description:
        "Избранное учебное портфолио, объединяющее технические знания, понимание бизнеса и ответственную работу с данными.",
      items: [
        {
          title: "Программная инженерия",
          description:
            "Изучаю, как идея превращается в структурированное и поддерживаемое программное решение через требования, проектирование и совместную работу.",
          skills: ["Анализ требований", "Проектирование систем", "Инженерные практики"],
        },
        {
          title: "Бизнес-информационные системы",
          description:
            "Изучаю, как информационные системы поддерживают бизнес-процессы, решения организаций и взаимодействие людей с технологиями.",
          skills: ["Бизнес-процессы", "Информационные системы", "Поддержка решений"],
        },
        {
          title: "Сбор и подготовка данных",
          description:
            "Учусь тщательно собирать, систематизировать и подготавливать данные, чтобы последующий анализ опирался на надёжную основу.",
          skills: ["Подготовка данных", "Методы исследования", "Качество данных"],
        },
      ],
    },
    activities: {
      eyebrow: "03 / Интересы и занятия",
      title: "Жизнь за пределами аудитории.",
      description:
        "Интересы, которые помогают мне сохранять любознательность, баланс и связь с окружающими людьми.",
      items: [
        {
          id: "reading",
          title: "Чтение",
          description:
            "Чтение помогает мне замедлиться, открывать новые взгляды и продолжать учиться за рамками учебной программы.",
          photoAlt: "Книжные полки и стенды с книгами в книжном магазине",
        },
        {
          id: "hiking",
          title: "Походы",
          description:
            "Время на природе помогает мне отдохнуть, восстановить баланс и провести время вдали от экранов.",
          photoAlt: "Группа студентов у горного озера",
        },
        {
          id: "volunteering",
          title: "Волонтёрство",
          description:
            "Я ценю возможность внести свой вклад, знакомиться с людьми и поддерживать полезные для общества инициативы.",
          photoAlt: "Группа студентов на приветственном мероприятии KBTU",
        },
      ],
    },
    projects: {
      eyebrow: "04 / Проекты текущего семестра",
      title: "Обучение через проектную работу.",
      description:
        "Это академические проекты, над которыми я работаю в текущем семестре. Они объединяют системное мышление, исследования и практическое сотрудничество.",
      items: [
        {
          name: "GymFlow",
          type: "Академический проект · 01",
          description:
            "Система бронирования спортзала, позволяющая изучать тренировки, записываться на занятия, управлять бронированиями и использовать цифровой кошелёк.",
          technologies: ["Lovable", "Supabase", "PostgreSQL"],
          contributionLabel: "Мой вклад",
          contribution:
            "Системный анализ, функциональные требования, бизнес-правила бронирования и функция переноса тренировок.",
        },
        {
          name: "CrunchLab",
          type: "Академический проект · 02",
          description:
            "Бизнес- и маркетинговое исследование сублимированных клубничных снеков для студентов.",
          technologies: ["Анализ конкурентов", "Исследование клиентов", "Бизнес-планирование"],
          contributionLabel: "Мой вклад",
          contribution: "Подготовка данных, анализ рынка и бизнес-аналитика.",
        },
      ],
    },
    plans: {
      eyebrow: "05 / Планы на будущее",
      title: "Продолжать учиться. Создавать осмысленно.",
      description:
        "Я хочу построить карьеру, в которой технические знания, аналитическое мышление и постоянное профессиональное развитие дополняют друг друга.",
      items: [
        "Совершенствовать навыки разработки программного обеспечения через регулярную практику.",
        "Развивать практические знания в области информационных систем, связывая теорию с реальными задачами.",
        "Участвовать в реальных технологических проектах и командной работе.",
        "Изучать бизнес-анализ и аналитику данных как направления будущего развития.",
        "Продолжать профессиональное развитие с любознательностью и дисциплиной.",
      ],
    },
    contact: {
      eyebrow: "06 / Контакты",
      title: "Мои работы на GitHub.",
      description:
        "В моём профиле GitHub можно следить за учебными проектами и видеть, как моя работа развивается со временем.",
      button: "Открыть GitHub",
      linkLabel: "github.com/beisen-dilnaz",
    },
    privacy: {
      eyebrow: "07 / Конфиденциальность",
      title: "О конфиденциальности просто и ясно.",
      description:
        "Это академическое личное портфолио, созданное для представления моего образования, обучения и текущих проектов.",
      items: [
        "Для просмотра сайта не требуются регистрация или учётная запись.",
        "Сайт не собирает персональную информацию через формы.",
        "На сайте не используются ненужное отслеживание или аналитика.",
        "Фотографии и внешние ресурсы должны использоваться с соответствующими разрешениями.",
        "Конфиденциальная личная информация на сайте не публикуется.",
      ],
    },
    footer: {
      text: "Программная инженерия · TSIS #01 · Дильназ Бейсенова",
      backToTop: "Наверх",
    },
  },
  kk: {
    languageLabel: "Тілді таңдаңыз",
    skipToContent: "Мазмұнға өту",
    openMenu: "Навигация мәзірін ашу",
    closeMenu: "Навигация мәзірін жабу",
    navLabel: "Портфолио бөлімдері",
    nav: {
      intro: "Өзім туралы",
      education: "Білім",
      subjects: "Пәндер",
      activities: "Қызығушылықтар",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс",
      privacy: "Құпиялылық",
    },
    intro: {
      eyebrow: "Бағдарламалық инженерия · TSIS #01",
      title: "Технологияға қызығушылық. Оқуға саналы көзқарас.",
      description:
        "Мен KBTU-дың «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Технологиялар, бағдарламалық жасақтама әзірлеу және бизнес-талдау пайдалы мәселелерді шешу үшін қалай бірлесетіні мені қызықтырады. Үздіксіз оқуды және жауапкершілікпен, практикалық жұмыс істеуді бағалаймын.",
      primaryCta: "Жобаларымды көру",
      secondaryCta: "Менің білімім",
      photoAlt: "KBTU салтанатында түлек киімін киген студенттер",
      photoCaption: "Қазақ-Британ техникалық университеті",
      photoNote: "Ақпараттық жүйелер · 3-курс",
      facts: [
        { label: "Студенттік ID", value: "24B031699" },
        { label: "Мамандық", value: "Ақпараттық жүйелер" },
        { label: "Курс", value: "3" },
        { label: "Топ", value: "Thu, 14 - 17" },
      ],
    },
    education: {
      eyebrow: "01 / Білім",
      title: "Әрі қарай дамып келе жатқан іргетас.",
      description:
        "Семейден Алматыға дейінгі оқу жолым академиялық біліміммен қатар ақпараттық жүйелерге деген қызығушылығымды қалыптастырды.",
      items: [
        {
          period: "2022—2024",
          title: "№ 125 орта мектеп",
          location: "Семей",
          description:
            "Мектеп білімін аяқтап, университетке дайындалуға көмектескен оқу дағдыларын қалыптастырдым.",
        },
        {
          period: "2024—қазіргі уақыт",
          title: "Қазақ-Британ техникалық университеті",
          location: "Ақпараттық жүйелер",
          description:
            "Ақпараттық жүйелерді оқып, бағдарламалық инженерияға, бизнес-талдауға және деректерге ерекше назар аударамын.",
        },
      ],
    },
    subjects: {
      eyebrow: "02 / Академиялық пәндер",
      title: "Не үйреніп жатырмын және ол неге маңызды.",
      description:
        "Техникалық түсінікті, бизнес ойлауды және деректермен жауапкершілікпен жұмыс істеуді байланыстыратын таңдаулы оқу портфолиосы.",
      items: [
        {
          title: "Бағдарламалық инженерия",
          description:
            "Талаптар, жобалау және командалық жұмыс арқылы идеяның құрылымдалған, қолдауға ыңғайлы бағдарламалық шешімге қалай айналатынын үйренемін.",
          skills: ["Талаптарды талдау", "Жүйені жобалау", "Инженерлік тәжірибе"],
        },
        {
          title: "Бизнес ақпараттық жүйелері",
          description:
            "Ақпараттық жүйелер бизнес-процестерді, ұйым шешімдерін және адамдар мен технологиялардың өзара байланысын қалай қолдайтынын зерттеймін.",
          skills: ["Бизнес-процестер", "Ақпараттық жүйелер", "Шешімдерді қолдау"],
        },
        {
          title: "Деректерді жинау және дайындау",
          description:
            "Кейінгі талдау сенімді негізге сүйенуі үшін деректерді мұқият жинауды, ұйымдастыруды және дайындауды үйренемін.",
          skills: ["Деректерді дайындау", "Зерттеу әдістері", "Деректер сапасы"],
        },
      ],
    },
    activities: {
      eyebrow: "03 / Қызығушылықтар мен іс-шаралар",
      title: "Сыныптан тыс өмір.",
      description:
        "Қызығушылығымды сақтауға, теңгерім табуға және айналамдағы адамдармен байланыста болуға көмектесетін іс-әрекеттер.",
      items: [
        {
          id: "reading",
          title: "Оқу",
          description:
            "Кітап оқу маған асықпай ойлануға, жаңа көзқарастарды ашуға және оқу бағдарламасынан тыс білім алуға көмектеседі.",
          photoAlt: "Кітап дүкеніндегі кітап сөрелері мен көрмелері",
        },
        {
          id: "hiking",
          title: "Табиғатқа серуендеу",
          description:
            "Табиғатта жүру маған демалуға, тыныштық табуға және экрандардан алыс уақыт өткізуге мүмкіндік береді.",
          photoAlt: "Тау көлінің жағасындағы студенттер тобы",
        },
        {
          id: "volunteering",
          title: "Волонтерлік",
          description:
            "Өз үлесімді қосуға, жаңа адамдармен танысуға және қоғамға пайдалы бастамаларды қолдауға мүмкіндік беретін істерді бағалаймын.",
          photoAlt: "KBTU-дың студенттерді қарсы алу іс-шарасындағы студенттер тобы",
        },
      ],
    },
    projects: {
      eyebrow: "04 / Ағымдағы семестр жобалары",
      title: "Жоба жұмысы арқылы үйрену.",
      description:
        "Бұл — мен ағымдағы семестрде жұмыс істеп жатқан академиялық жобаларым. Олар жүйелі ойлауды, зерттеуді және практикалық командалық жұмысты біріктіреді.",
      items: [
        {
          name: "GymFlow",
          type: "Академиялық жоба · 01",
          description:
            "Пайдаланушыларға жаттығуларды көруге, сессияларға жазылуға, брондауларды басқаруға және цифрлық әмиянды пайдалануға мүмкіндік беретін спортзал брондау жүйесі.",
          technologies: ["Lovable", "Supabase", "PostgreSQL"],
          contributionLabel: "Менің үлесім",
          contribution:
            "Жүйелік талдау, функционалдық талаптар, брондау бизнес-ережелері және жаттығуды басқа уақытқа ауыстыру функциясы.",
        },
        {
          name: "CrunchLab",
          type: "Академиялық жоба · 02",
          description:
            "Студенттерге арналған сублимацияланған құлпынай тағамдарына бағытталған бизнес және нарық зерттеуі жобасы.",
          technologies: ["Бәсекелестерді талдау", "Тұтынушыларды зерттеу", "Бизнес-жоспарлау"],
          contributionLabel: "Менің үлесім",
          contribution: "Деректерді дайындау, нарықты талдау және бизнес-аналитика.",
        },
      ],
    },
    plans: {
      eyebrow: "05 / Болашақ жоспарлар",
      title: "Үнемі үйрену. Мақсатпен әзірлеу.",
      description:
        "Техникалық білім, аналитикалық ойлау және үздіксіз кәсіби даму бір-бірін толықтыратын мансап құрғым келеді.",
      items: [
        "Тұрақты тәжірибе арқылы бағдарламалық жасақтама әзірлеу дағдыларымды жетілдіру.",
        "Теорияны нақты қажеттіліктермен байланыстыратын практикалық ақпараттық жүйелер білімімді дамыту.",
        "Нақты технологиялық жобаларға және командалық жұмысқа қатысу.",
        "Бизнес-талдау мен деректер аналитикасын болашақ даму бағыттары ретінде зерттеу.",
        "Қызығушылықпен және тәртіппен кәсіби дамуды жалғастыру.",
      ],
    },
    contact: {
      eyebrow: "06 / Байланыс",
      title: "Жұмыстарым GitHub-та.",
      description:
        "Менің GitHub профилимде оқу жобаларымды көріп, жұмыстарымның уақыт өте қалай дамып жатқанын бақылауға болады.",
      button: "GitHub профилін ашу",
      linkLabel: "github.com/beisen-dilnaz",
    },
    privacy: {
      eyebrow: "07 / Құпиялылық",
      title: "Құпиялылық туралы ашық әрі түсінікті.",
      description:
        "Бұл — білімімді, оқу барысымды және ағымдағы жобаларымды таныстыру үшін жасалған академиялық жеке портфолио.",
      items: [
        "Сайтты көру үшін тіркелу немесе пайдаланушы тіркелгісі қажет емес.",
        "Сайт нысандар арқылы жеке ақпаратты қасақана жинамайды.",
        "Сайтта артық бақылау немесе аналитика қолданылмайды.",
        "Фотосуреттер мен сыртқы ресурстар тиісті рұқсаттармен пайдаланылуы керек.",
        "Құпия жеке ақпарат сайтта көрсетілмейді.",
      ],
    },
    footer: {
      text: "Бағдарламалық инженерия · TSIS #01 · Дильназ Бейсенова",
      backToTop: "Жоғарыға",
    },
  },
};

export function isLanguage(value: string | null): value is Language {
  return value !== null && languages.includes(value as Language);
}
