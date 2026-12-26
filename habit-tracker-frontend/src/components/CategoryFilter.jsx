import { useLanguage } from '../context/LanguageContext';

export const CategoryFilter = ({ selectedCategory, onSelectCategory, categories, isLoading }) => {
  const { t } = useLanguage();

  if (isLoading) {
    return <div className="muted">{t('filter.loading')}</div>;
  }

  return (
    <div className="category-filter">
      <button
        type="button"
        onClick={() => onSelectCategory(null)}
        className={`filter-pill${selectedCategory === null ? ' active' : ''}`}
      >
        {t('filter.all')}
      </button>
      <button
        type="button"
        onClick={() => onSelectCategory('null')}
        className={`filter-pill${selectedCategory === 'null' ? ' active' : ''}`}
      >
        {t('filter.uncategorized')}
      </button>
      {categories?.map((cat) => (
        <button
          type="button"
          key={cat._id}
          onClick={() => onSelectCategory(cat._id)}
          className={`filter-pill${selectedCategory === cat._id ? ' active' : ''}`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};
