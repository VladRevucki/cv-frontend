import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'ru' | 'en';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'ru';
    const stored = localStorage.getItem('lang');
    return stored === 'ru' || stored === 'en' ? stored : 'ru';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggle = () => setLangState((l) => (l === 'ru' ? 'en' : 'ru'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

// ---------- Translations ----------

export const translations = {
  ru: {
    nav: {
      achievements: 'Достижения',
      experience: 'Опыт',
      stack: 'Стек',
      portfolio: 'Портфолио',
      contact: 'Связаться',
    },
    hero: {
      badge: '5+ лет коммерческого опыта • с 2022 года',
      name: 'Владислав Ревуцкий',
      role: 'Front-End Developer',
      description:
        'Разрабатываю высоконагруженные веб-приложения, real-time интерфейсы, маркетплейсы и корпоративные платформы на React, TypeScript, Next.js с архитектурой Feature-Sliced Design. Фокусируюсь на скорости загрузки, отзывчивости UI и чистом масштабируемом коде.',
      ctaProjects: 'Смотреть проекты',
      emailLabel: 'vlad-revuckii@mail.ru',
    },
    achievements: {
      title: 'Ключевые достижения',
      subtitle: 'Оптимизация производительности и модернизация архитектуры',
      items: [
        {
          id: 'load-speed',
          value: '2,5с → 1,0с',
          title: 'Ускорение загрузки',
          description: 'Оптимизировал критический путь рендеринга и бандл в транспортном real-time проекте ООО «ИТС-Бел».',
          badge: '-60% времени',
          icon: 'bolt',
          color: 'cyan',
          barWidth: '85%',
          barGradient: 'bg-gradient-to-r from-cyan-400 to-emerald-400',
          badgeColor: 'bg-emerald-500/10 text-emerald-500',
        },
        {
          id: 'latency',
          value: '-30%',
          title: 'Снижение задержки обновлений',
          description: 'Оптимизировал поток обновлений данных и перерисовку компонентов на iGaming-платформе в ООО «Спортдата».',
          badge: 'Real-Time UI',
          icon: 'clock',
          color: 'indigo',
          barWidth: '75%',
          barGradient: 'bg-gradient-to-r from-indigo-400 to-cyan-400',
          badgeColor: 'bg-indigo-500/10 text-indigo-400',
        },
        {
          id: 'migration',
          value: '40% кода',
          title: 'Миграция легаси на React + TS',
          description: 'Перевёл ключевые модули корпоративной платформы ООО «СтройИнвестСмета» на современный типизированный стек.',
          badge: 'Refactoring',
          icon: 'refresh',
          color: 'emerald',
          barWidth: '70%',
          barGradient: 'bg-gradient-to-r from-emerald-400 to-teal-400',
          badgeColor: 'bg-cyan-500/10 text-cyan-400',
        },
      ],
    },
    experience: {
      title: 'Опыт работы',
      items: [
        {
          id: 'its-bel',
          company: 'ООО «ИТС-Бел»',
          role: 'Front-End Developer • Мониторинг городского транспорта в реальном времени',
          description: 'Разработка и оптимизация высоконагруженного интерфейса мониторинга городского транспорта в режиме реального времени: работа с потоковыми данными, интерактивными картами и таблицами телеметрии.',
          period: 'с мая 2026 — н.в.',
          color: 'cyan',
          tags: ['⚡ Ускорение загрузки: 2,5с → 1с', 'Real-time', 'React / TypeScript', 'Next.js / SSR'],
        },
        {
          id: 'lidpro',
          company: 'ООО «ЛидПро Групп»',
          role: 'Front-End Developer • Маркетплейс',
          description: 'Разработка клиентской части маркетплейса: каталоги, фильтрация, карточки товаров, корзина и интеграция с API на современном стеке React / TypeScript.',
          period: 'март — май 2026',
          color: 'indigo',
          tags: ['E-commerce', 'React / TypeScript', 'PHP / Laravel', 'FSD'],
        },
        {
          id: 'sportdata',
          company: 'ООО «Спортдата»',
          role: 'Front-End Developer • iGaming-платформа',
          description: 'Разработка динамических интерфейсов iGaming-платформы с частым обновлением коэффициентов и событий. Повышение отзывчивости UI под нагрузкой.',
          period: 'август 2025 — февраль 2026',
          color: 'indigo',
          tags: ['📉 Задержка обновлений -30%', 'React / TypeScript'],
        },
        {
          id: 'stroyinvest',
          company: 'ООО «СтройИнвестСмета»',
          role: 'Front-End Developer • Корпоративная платформа',
          description: 'Разработка и поддержка корпоративной веб-платформы, сложных форм и расчётных модулей. Проведение поэтапной модернизации кодовой базы.',
          period: 'март 2022 — июль 2025',
          color: 'slate',
          tags: ['♻️ Миграция 40% легаси на React + TS', 'Enterprise UI'],
        },
      ],
    },
    stack: {
      title: 'Технологический стек',
      items: [
        { name: 'React 18+', detail: '5+ лет', cat: 'core' },
        { name: 'TypeScript', detail: 'Strict / Generics', cat: 'core' },
        { name: 'Next.js', detail: 'SSR / App Router', cat: 'core' },
        { name: 'Feature-Sliced Design (FSD)', detail: 'Архитектура', cat: 'arch' },
        { name: 'Web Performance', detail: 'Core Web Vitals', cat: 'arch' },
        { name: 'Real-time / Legacy Migration', detail: 'Production', cat: 'arch' },
      ],
      languages: {
        title: 'Языки',
        note: 'Свободно читаю техническую документацию и веду переписку на английском языке.',
        items: [
          { name: 'Белорусский', level: 'Родной', percent: 100, gradient: 'from-emerald-400 to-cyan-400', color: 'text-emerald-500' },
          { name: 'Русский', level: 'C2 (В совершенстве)', percent: 98, gradient: 'from-cyan-400 to-indigo-400', color: 'text-cyan-500' },
          { name: 'Английский', level: 'B1 (Intermediate)', percent: 60, gradient: 'from-indigo-400 to-purple-400', color: 'text-indigo-400' },
        ],
      },
    },
    portfolio: {
      title: 'Портфолио',
      allRepos: 'Все репозитории на GitHub',
      live: 'Открыть Live',
      github: 'GitHub',
      items: [
        {
          id: 'visatime',
          title: 'VisaTime',
          badge: 'Pet-проект / Портфолио',
          description: 'Веб-приложение для оформления виз в Шенген, Великобританию, США и другие страны.',
          longDescription: 'Приложение позволяет пользователю выбрать направление, получить информацию о ценах, сроках и условиях получения визы, а также позволяет отправить заявку через форму обратной связи.',
          tags: ['React 19', 'TypeScript', 'FSD', 'Tailwind CSS v4', 'SCSS', 'React Router v7', 'Axios', 'Framer Motion', 'Lucide React', 'React Icons', 'Vite'],
          liveUrl: 'https://visa-time-travel.vercel.app/',
          repoUrl: 'https://github.com/VladRevucki/VisaTime-',
          accent: 'cyan',
        },
        {
          id: 'react-cards',
          title: 'React Cards App',
          badge: 'EdTech / Cards',
          description: 'Интерактивное приложение с вопросами по React для подготовки',
          longDescription: 'Приложение в формате интерактивных карточек с вопросами и ответами по React. Помогает структурировать знания и готовиться к техническим собеседованиям.',
          tags: ['React', 'Interactive UI', 'Render'],
          liveUrl: 'https://react-cards-app-yw1h.onrender.com',
          repoUrl: 'https://github.com/VladRevucki/React-App',
          accent: 'indigo',
        },
      ],
    },
    contacts: {
      copied: 'Скопировано в буфер обмена',
    },
    footer: {
      copyright: 'Владислав Ревуцкий • Front-End Developer',
    },
    codeCard: { filename: 'developer.config.ts' },
  },
  en: {
    nav: {
      achievements: 'Achievements',
      experience: 'Experience',
      stack: 'Stack',
      portfolio: 'Portfolio',
      contact: 'Contact',
    },
    hero: {
      badge: '5+ years of commercial experience • since 2022',
      name: 'Vladislav Revucki',
      role: 'Front-End Developer',
      description:
        'I build high-load web applications, real-time interfaces, marketplaces and enterprise platforms with React, TypeScript, Next.js and Feature-Sliced Design. Focused on load speed, responsive UI and clean scalable code.',
      ctaProjects: 'View projects',
      emailLabel: 'vlad-revuckii@mail.ru',
    },
    achievements: {
      title: 'Key achievements',
      subtitle: 'Performance optimization and architecture modernization',
      items: [
        {
          id: 'load-speed',
          value: '2.5s → 1.0s',
          title: 'Faster loading',
          description: 'Optimized the critical rendering path and bundle in the real-time transport project at ITS-Bel LLC.',
          badge: '-60% time',
          icon: 'bolt',
          color: 'cyan',
          barWidth: '85%',
          barGradient: 'bg-gradient-to-r from-cyan-400 to-emerald-400',
          badgeColor: 'bg-emerald-500/10 text-emerald-500',
        },
        {
          id: 'latency',
          value: '-30%',
          title: 'Lower update latency',
          description: 'Optimized the data update flow and component re-rendering on the iGaming platform at Sportdata LLC.',
          badge: 'Real-Time UI',
          icon: 'clock',
          color: 'indigo',
          barWidth: '75%',
          barGradient: 'bg-gradient-to-r from-indigo-400 to-cyan-400',
          badgeColor: 'bg-indigo-500/10 text-indigo-400',
        },
        {
          id: 'migration',
          value: '40% of code',
          title: 'Legacy migration to React + TS',
          description: 'Migrated key modules of the enterprise platform at StroyInvestSmeta LLC to a modern typed stack.',
          badge: 'Refactoring',
          icon: 'refresh',
          color: 'emerald',
          barWidth: '70%',
          barGradient: 'bg-gradient-to-r from-emerald-400 to-teal-400',
          badgeColor: 'bg-cyan-500/10 text-cyan-400',
        },
      ],
    },
    experience: {
      title: 'Work experience',
      items: [
        {
          id: 'its-bel',
          company: 'ITS-Bel LLC',
          role: 'Front-End Developer • Real-time city transport monitoring',
          description: 'Development and optimization of a high-load real-time city transport monitoring interface: streaming data, interactive maps and telemetry tables.',
          period: 'from May 2026 — present',
          color: 'cyan',
          tags: ['⚡ Loading speed: 2.5s → 1s', 'Real-time', 'React / TypeScript', 'Next.js / SSR'],
        },
        {
          id: 'lidpro',
          company: 'LidPro Group LLC',
          role: 'Front-End Developer • Marketplace',
          description: 'Client-side marketplace development: catalogs, filtering, product cards, cart and API integration on a modern React / Next.js stack.',
          period: 'March — May 2026',
          color: 'indigo',
          tags: ['E-commerce', 'PHP / Laravel', 'FSD'],
        },
        {
          id: 'sportdata',
          company: 'Sportdata LLC',
          role: 'Front-End Developer • iGaming platform',
          description: 'Dynamic interfaces for an iGaming platform with frequent odds and event updates. Improved UI responsiveness under load.',
          period: 'August 2025 — February 2026',
          color: 'indigo',
          tags: ['📉 Update latency -30%', 'React / TypeScript'],
        },
        {
          id: 'stroyinvest',
          company: 'StroyInvestSmeta LLC',
          role: 'Front-End Developer • Enterprise platform',
          description: 'Development and maintenance of an enterprise web platform, complex forms and calculation modules. Gradual codebase modernization.',
          period: 'March 2022 — July 2025',
          color: 'slate',
          tags: ['♻️ 40% legacy migrated to React + TS', 'Enterprise UI'],
        },
      ],
    },
    stack: {
      title: 'Tech stack',
      filters: { all: 'All', core: 'Core', arch: 'Architecture & Perf' },
      items: [
        { name: 'React 18+', detail: '5+ years', cat: 'core' },
        { name: 'TypeScript', detail: 'Strict / Generics', cat: 'core' },
        { name: 'Next.js', detail: 'SSR / App Router', cat: 'core' },
        { name: 'Feature-Sliced Design (FSD)', detail: 'Architecture', cat: 'arch' },
        { name: 'Web Performance', detail: 'Core Web Vitals', cat: 'arch' },
        { name: 'Real-time / Legacy Migration', detail: 'Production', cat: 'arch' },
      ],
      languages: {
        title: 'Languages',
        note: 'I read technical documentation and correspond in English fluently.',
        items: [
          { name: 'Belarusian', level: 'Native', percent: 100, gradient: 'from-emerald-400 to-cyan-400', color: 'text-emerald-500' },
          { name: 'Russian', level: 'C2 (Proficient)', percent: 98, gradient: 'from-cyan-400 to-indigo-400', color: 'text-cyan-500' },
          { name: 'English', level: 'B1 (Intermediate)', percent: 60, gradient: 'from-indigo-400 to-purple-400', color: 'text-indigo-400' },
        ],
      },
    },
    portfolio: {
      title: 'Portfolio',
      allRepos: 'All repositories on GitHub',
      live: 'Open Live',
      github: 'GitHub',
      items: [
        {
          id: 'visatime',
          title: 'VisaTime',
          badge: 'Pet project / Portfolio',
          domain: 'visa-time-travel.vercel.app',
          description: 'A web app for obtaining visas to Schengen, the UK, the USA and other countries. Users pick a destination, get info on prices, timelines and conditions, and submit a request via a contact form.',
          longDescription: 'Role: Front-End Developer (full ownership). Tasks: built an SPA landing on React 19 + TypeScript with FSD architecture; set up React Router v7 with lazy-loaded pages and a loading indicator; implemented responsive layouts for Home, About and Contacts pages, the destination catalog, country cards and 404 using Tailwind CSS v4 and SCSS; used Framer Motion, Lucide React and React Icons. Results: fully responsive landing with a destination catalog and detailed country cards; load optimization via code splitting and lazy routes; strict TypeScript typing and ESLint linting; lead-capture form with validation and ready API integration; modular FSD structure.',
          tags: ['React 19', 'TypeScript', 'FSD', 'Tailwind CSS v4', 'SCSS', 'React Router v7', 'Axios', 'Framer Motion', 'Lucide React', 'React Icons', 'Vite'],
          liveUrl: 'https://visa-time-travel.vercel.app/',
          repoUrl: 'https://github.com/VladRevucki/VisaTime-',
          accent: 'cyan',
        },
        {
          id: 'react-cards',
          title: 'React Cards App',
          badge: 'EdTech / Cards',
          domain: 'onrender.com',
          description: 'Interactive app with React questions for interview prep',
          longDescription: 'An interactive flashcard app with React questions and answers. Helps structure knowledge and prepare for technical interviews.',
          tags: ['React', 'Interactive UI', 'Render'],
          liveUrl: 'https://react-cards-app-yw1h.onrender.com',
          repoUrl: 'https://github.com/VladRevucki/React-App',
          accent: 'indigo',
        },
      ],
    },
    contacts: {
      copied: 'Copied to clipboard',
    },
    footer: {
      copyright: 'Vladislav Revucki • Front-End Developer',
    },
    codeCard: { filename: 'developer.config.ts' },
  },
};

export function useTranslation() {
  const { lang } = useLanguage();
  return translations[lang];
}
