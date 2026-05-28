import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'ar', name: 'العربية' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
  ];

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-gray-400" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className={`px-3 py-1 text-xs rounded-lg transition ${
            i18n.language === lang.code
              ? 'bg-blue-600 text-white'
              : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};
