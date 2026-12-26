import { useLanguage } from '../context/LanguageContext';

export const LanguageToggle = ({ className = '' }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`lang-toggle ${className}`.trim()}
      role="group"
      aria-label={t('common.langLabel')}
    >
      <button
        type="button"
        className={`lang-btn${lang === 'en' ? ' active' : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-btn${lang === 'ru' ? ' active' : ''}`}
        onClick={() => setLang('ru')}
        aria-pressed={lang === 'ru'}
      >
        RU
      </button>
    </div>
  );
};
