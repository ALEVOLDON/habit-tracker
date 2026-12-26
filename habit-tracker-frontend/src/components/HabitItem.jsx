import { useState, useEffect } from 'react';
import { useHabits } from '../context/HabitContext';
import { useLanguage } from '../context/LanguageContext';

export const HabitItem = ({ habit }) => {
  const { deleteHabit, checkHabit, updateHabit, isLoading } = useHabits();
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(habit.title);
  const [frequency, setFrequency] = useState(habit.frequency);
  const today = new Date().toISOString().split('T')[0];
  const doneToday = Array.isArray(habit.progress) && habit.progress.includes(today);
  const percentage = habit.stats?.percentage;
  const streak = habit.stats?.streak;

  useEffect(() => {
    setTitle(habit.title);
    setFrequency(habit.frequency);
  }, [habit.title, habit.frequency]);

  const handleDelete = () => {
    if (window.confirm(t('habit.confirmDelete', { title: habit.title }))) {
      deleteHabit(habit._id);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setTitle(habit.title);
      setIsEditing(false);
      return;
    }
    await updateHabit(habit._id, { title, frequency });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(habit.title);
    setFrequency(habit.frequency);
    setIsEditing(false);
  };

  return (
    <div className="habit-item">
      <div className="habit-main">
        {isEditing ? (
          <div className="habit-edit-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLoading}
              className="input-inline"
            />
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              disabled={isLoading}
              className="select-inline"
            >
              <option value="daily">{t('common.daily')}</option>
              <option value="weekly">{t('common.weekly')}</option>
            </select>
          </div>
        ) : (
          <>
            <div className="habit-title">{habit.title}</div>
            <div className="habit-meta">
              {habit.frequency === 'weekly' ? t('common.weekly') : t('common.daily')}
              {habit.categoryId && habit.categoryId.name ? ` · ${habit.categoryId.name}` : ''}
              {typeof percentage === 'number' ? ` · ${t('habit.progress', { pct: percentage })}` : ''}
              {typeof streak === 'number' ? ` · ${t('habit.streak', { streak })}` : ''}
            </div>
            <div className="habit-meta">
              <span className={`badge ${doneToday ? 'badge-success' : 'badge-muted'}`}>
                {doneToday ? t('habit.doneToday') : t('habit.notDoneToday')}
              </span>
            </div>
          </>
        )}
      </div>
      <div className="habit-actions">
        {isEditing ? (
          <>
            <button type="button" onClick={handleSave} disabled={isLoading} title={t('habit.title.save')} aria-label={t('habit.title.save')}>✓</button>
            <button type="button" onClick={handleCancel} disabled={isLoading} className="secondary" title={t('habit.title.cancel')} aria-label={t('habit.title.cancel')}>✕</button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => checkHabit(habit._id)} disabled={isLoading} title={t('habit.title.check')} aria-label={t('habit.title.check')}>✓</button>
            <button type="button" onClick={() => setIsEditing(true)} disabled={isLoading} title={t('habit.title.edit')} aria-label={t('habit.title.edit')}>✎</button>
            <button type="button" onClick={handleDelete} disabled={isLoading} className="danger" title={t('habit.title.delete')} aria-label={t('habit.title.delete')}>✕</button>
          </>
        )}
      </div>
    </div>
  );
};
