import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useHabits } from '../context/HabitContext';
import { api } from '../services/api';
import { AddHabitForm } from '../components/AddHabitForm';
import { HabitList } from '../components/HabitList';
import { CategoryFilter } from '../components/CategoryFilter';
import { CategoryManager } from '../components/CategoryManager';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { habits, fetchHabits, addHabit, isLoading, error } = useHabits();
  const { logout } = useAuth();
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const loadCategories = useCallback(async () => {
    setIsLoadingCategories(true);
    try {
      const data = await api.getCategories();
      setCategories(data);
      return data;
    } catch (err) {
      console.error('Failed to load categories', err);
      setCategories([]);
      return [];
    } finally {
      setIsLoadingCategories(false);
    }
  }, []);

  const handleCategoryChange = useCallback(async () => {
    const updatedCategories = await loadCategories();
    setSelectedCategory((prev) => {
      if (!prev || prev === 'null') return prev;
      return updatedCategories.some((cat) => cat._id === prev) ? prev : null;
    });
    fetchHabits();
  }, [loadCategories, fetchHabits]);

  const handleQuickAdd = useCallback(async (title) => {
    await addHabit({ title, frequency: 'daily', categoryId: null });
    fetchHabits();
  }, [addHabit, fetchHabits]);

  useEffect(() => {
    fetchHabits();
    loadCategories();
  }, [fetchHabits, loadCategories]);

  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter((h) => Array.isArray(h.progress) && h.progress.includes(today)).length;
  const averageProgress = habits.length > 0
    ? Math.round(habits.reduce((sum, h) => sum + (h.stats?.percentage ?? 0), 0) / habits.length)
    : 0;
  const bestStreak = habits.reduce((max, h) => Math.max(max, h.stats?.streak ?? 0), 0);

  const filteredHabits = habits.filter((habit) => {
    if (selectedCategory === null) return true;
    if (selectedCategory === 'null') return !habit.categoryId;
    const habitCategoryId = typeof habit.categoryId === 'string' ? habit.categoryId : habit.categoryId?._id;
    return habitCategoryId === selectedCategory;
  });

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Трекер привычек</h1>
          <p className="muted">Добавляйте привычки, отмечайте выполнение и управляйте категориями.</p>
          <Link to="/" className="btn ghost" style={{ marginTop: '8px', display: 'inline-block' }}>На главную</Link>
        </div>
        <button onClick={logout} className="secondary">Выйти</button>
      </header>

      <section className="stats-grid" aria-label="Сводка">
        <div className="stat-card">
          <div className="stat-value">{habits.length}</div>
          <div className="stat-label">Всего привычек</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completedToday}/{habits.length}</div>
          <div className="stat-label">Выполнено сегодня</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{averageProgress}%</div>
          <div className="stat-label">Средний прогресс</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{bestStreak}</div>
          <div className="stat-label">Лучший стрик</div>
        </div>
      </section>

      <AddHabitForm onHabitAdded={() => { fetchHabits(); }} categories={categories} isLoadingCategories={isLoadingCategories} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categories={categories}
        isLoading={isLoadingCategories}
      />

      <HabitList
        habits={filteredHabits}
        isLoading={isLoading}
        error={error}
        isFiltered={selectedCategory !== null}
        onQuickAdd={handleQuickAdd}
      />

      <CategoryManager categories={categories} onCategoryChange={handleCategoryChange} />
    </div>
  );
};

export default DashboardPage;
