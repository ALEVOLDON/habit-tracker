import HabitListSkeleton from './HabitListSkeleton';
import { HabitItem } from './HabitItem';
import { useLanguage } from '../context/LanguageContext';

export const HabitList = ({ habits, isLoading, error, isFiltered = false, onQuickAdd }) => {
  const { t } = useLanguage();
  const quickHabits = [t('list.quick.1'), t('list.quick.2'), t('list.quick.3')];

  if (isLoading && habits.length === 0) {
    return <HabitListSkeleton />;
  }

  if (error) {
    return <div className="error">{t('list.errorPrefix')}: {error}</div>;
  }

  if (!isLoading && habits.length === 0) {
    if (isFiltered) {
      return (
        <div className="empty-state">
          <div className="empty-state-title">{t('list.emptyFiltered.title')}</div>
          <p className="muted">{t('list.emptyFiltered.desc')}</p>
        </div>
      );
    }

    return (
      <div className="empty-state">
        <div className="empty-state-title">{t('list.empty.title')}</div>
        <p className="muted">{t('list.empty.desc')}</p>
        {onQuickAdd && (
          <div className="quick-add-row">
            {quickHabits.map((title) => (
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
