import { useState } from 'react';
import { useAsync } from '../hooks/useAsync';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';

export const AddHabitForm = ({ onHabitAdded, categories, isLoadingCategories }) => {
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState('daily');
  const [categoryId, setCategoryId] = useState('');
  const { execute: addHabit, isLoading, error } = useAsync();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || isLoading || isLoadingCategories) return;

    try {
      await addHabit(() => api.createHabit({ title, frequency, categoryId: categoryId || null }));
      setTitle('');
      setFrequency('daily');
      setCategoryId('');
      onHabitAdded();
    } catch (err) {
      console.error('Failed to add habit:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="card-title">{t('form.add.title')}</h3>
      <div className="form-row add-habit-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t('form.add.placeholder')}
          disabled={isLoading || isLoadingCategories}
        />
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
          disabled={isLoading || isLoadingCategories}
        >
          <option value="daily">{t('common.daily')}</option>
          <option value="weekly">{t('common.weekly')}</option>
        </select>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          disabled={isLoading || isLoadingCategories}
        >
          <option value="">{isLoadingCategories ? t('common.loading') : t('form.add.noCategory')}</option>
          {categories?.map((cat) => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
        <button type="submit" disabled={isLoading || isLoadingCategories}>
          {isLoading ? t('form.add.submitting') : t('form.add.submit')}
        </button>
      </div>
      {error && <p className="error">{t('form.add.errorPrefix')}: {error}</p>}
    </form>
  );
};
