export const CategoryFilter = ({ selectedCategory, onSelectCategory, categories, isLoading }) => {
  if (isLoading) {
    return <div className="muted">Загружаем категории...</div>;
  }

  return (
    <div className="category-filter">
      <button
        type="button"
        onClick={() => onSelectCategory(null)}
        className={`filter-pill${selectedCategory === null ? ' active' : ''}`}
      >
        Все
      </button>
      <button
        type="button"
        onClick={() => onSelectCategory('null')}
        className={`filter-pill${selectedCategory === 'null' ? ' active' : ''}`}
      >
        Без категории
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
