import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  ar: {
    translation: {
      // Navigation
      home: 'الرئيسية',
      opportunities: 'الفرص',
      compare: 'مقارنة',
      reports: 'التقارير',
      partners: 'الشركاء',
      news: 'الأخبار',
      forum: 'المنتدى',
      liveStreams: 'البث المباشر',
      profile: 'الملف الشخصي',

      // Pages
      opportunitiesTitle: 'الفرص الاستثمارية',
      opportunitiesDesc: 'اكتشف أفضل الفرص الاستثمارية حسب معايرك الخاصة',
      
      reportsTitle: 'التقارير والإحصائيات',
      reportsDesc: 'تحليل شامل للبيانات الاقتصادية والاستثمارية والاجتماعية',
      
      partnersTitle: 'الشركاء والمستثمرون',
      partnersDesc: 'اكتشف فرصاً للتعاون والاستثمار المشترك مع شركائنا العالميين',
      
      newsTitle: 'الأخبار والتحديثات',
      newsDesc: 'آخر المستجدات والفرص الاستثمارية والتحليلات الاقتصادية',
      
      forumTitle: 'المنتدى والنقاشات',
      forumDesc: 'تبادل التجارب والمعرفة مع مستثمرين آخرين وخبراء',
      
      liveStreamTitle: 'البث المباشر والندوات',
      liveStreamDesc: 'ندوات تدريبية وجلسات حوار مع خبراء الاستثمار',

      // Common
      search: 'بحث',
      filter: 'فلترة',
      download: 'تحميل',
      share: 'شارك',
      like: 'إعجاب',
      subscribe: 'اشترك',
      loading: 'جاري التحميل...',
      noResults: 'لا توجد نتائج',
    },
  },
  en: {
    translation: {
      // Navigation
      home: 'Home',
      opportunities: 'Opportunities',
      compare: 'Compare',
      reports: 'Reports',
      partners: 'Partners',
      news: 'News',
      forum: 'Forum',
      liveStreams: 'Live Streams',
      profile: 'Profile',

      // Pages
      opportunitiesTitle: 'Investment Opportunities',
      opportunitiesDesc: 'Discover the best investment opportunities according to your criteria',
      
      reportsTitle: 'Reports and Statistics',
      reportsDesc: 'Comprehensive analysis of economic, investment and social data',
      
      partnersTitle: 'Partners and Investors',
      partnersDesc: 'Discover opportunities for cooperation and joint investment with our global partners',
      
      newsTitle: 'News and Updates',
      newsDesc: 'Latest news, investment opportunities and economic analysis',
      
      forumTitle: 'Forum and Discussions',
      forumDesc: 'Share experiences and knowledge with other investors and experts',
      
      liveStreamTitle: 'Live Streams and Seminars',
      liveStreamDesc: 'Training seminars and dialogue sessions with investment experts',

      // Common
      search: 'Search',
      filter: 'Filter',
      download: 'Download',
      share: 'Share',
      like: 'Like',
      subscribe: 'Subscribe',
      loading: 'Loading...',
      noResults: 'No results found',
    },
  },
  fr: {
    translation: {
      // Navigation
      home: 'Accueil',
      opportunities: 'Opportunités',
      compare: 'Comparer',
      reports: 'Rapports',
      partners: 'Partenaires',
      news: 'Actualités',
      forum: 'Forum',
      liveStreams: 'Diffusions en Direct',
      profile: 'Profil',

      // Pages
      opportunitiesTitle: 'Opportunités d\'investissement',
      opportunitiesDesc: 'Découvrez les meilleures opportunités d\'investissement selon vos critères',
      
      reportsTitle: 'Rapports et Statistiques',
      reportsDesc: 'Analyse complète des données économiques, d\'investissement et sociales',
      
      partnersTitle: 'Partenaires et Investisseurs',
      partnersDesc: 'Découvrez les opportunités de coopération et d\'investissement conjoint',
      
      newsTitle: 'Actualités et Mises à jour',
      newsDesc: 'Dernières nouvelles, opportunités d\'investissement et analyses économiques',
      
      forumTitle: 'Forum et Discussions',
      forumDesc: 'Partagez vos expériences et connaissances avec d\'autres investisseurs',
      
      liveStreamTitle: 'Diffusions en Direct et Séminaires',
      liveStreamDesc: 'Séminaires de formation et séances de dialogue avec des experts',

      // Common
      search: 'Rechercher',
      filter: 'Filtrer',
      download: 'Télécharger',
      share: 'Partager',
      like: 'Aimer',
      subscribe: 'S\'abonner',
      loading: 'Chargement...',
      noResults: 'Aucun résultat trouvé',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
