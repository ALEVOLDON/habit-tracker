import HabitListSkeleton from './HabitListSkeleton';
import { HabitItem } from './HabitItem';

const QUICK_HABITS = ['Пить воду', 'Зарядка 15 минут', 'Чтение 20 минут'];

export const HabitList = ({ habits, isLoading, error, isFiltered = false, onQuickAdd }) => {
  if (isLoading && habits.length === 0) {
    return <HabitListSkeleton />;
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>;
  }

  if (!isLoading && habits.length === 0) {
    if (isFiltered) {
      return (
        <div className="empty-state">
          <div className="empty-state-title">В этой категории пока нет привычек</div>
          <p className="muted">Выберите другую категорию или добавьте новую привычку выше.</p>
        </div>
      );
    }

    return (
      <div className="empty-state">
        <div className="empty-state-title">У вас пока нет привычек</div>
        <p className="muted">Добавьте свою первую привычку в форме выше или начните с готового варианта:</p>
        {onQuickAdd && (
          <div className="quick-add-row">
            {QUICK_HABITS.map((title) => (
              <button
                key={title}
                type="button"
                className="filter-pill"
                onClick={() => onQuickAdd(title)}
              >
                + {title}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem key={habit._id} habit={habit} />
      ))}
    </div>
  );
};
