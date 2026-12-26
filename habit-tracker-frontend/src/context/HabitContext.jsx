import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/api';
import { useAsync } from '../hooks/useAsync';
import { useLanguage } from './LanguageContext';
import { notificationService } from '../notificationService';

const HabitContext = createContext();

const mergeHabit = (prevHabit, updatedHabit) => {
  const prevCatId =
    typeof prevHabit.categoryId === 'string' ? prevHabit.categoryId : prevHabit.categoryId?._id;
  const preservedCategory =
    typeof updatedHabit.categoryId === 'string' && updatedHabit.categoryId === prevCatId
      ? prevHabit.categoryId
      : updatedHabit.categoryId;

  return {
    ...prevHabit,
    ...updatedHabit,
    categoryId: preservedCategory,
  };
};

// eslint-disable-next-line react-refresh/only-export-components
export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const { execute, isLoading, error } = useAsync();
  const { t } = useLanguage();

  const fetchHabits = useCallback(async () => {
    try {
      const fetchedHabits = await execute(api.getHabits);
      if (Array.isArray(fetchedHabits)) {
        setHabits(fetchedHabits);
      } else {
        setHabits([]);
      }
    } catch {
      notificationService.error(t('notify.fetchHabitsError'));
    }
  }, [execute, t]);

  const addHabit = useCallback(async (habitData) => {
    try {
      const newHabit = await execute(() => api.createHabit(habitData));
      if (newHabit) {
        setHabits((prevHabits) => [...prevHabits, newHabit]);
        notificationService.success(t('notify.addHabitSuccess'));
        return newHabit;
      }
    } catch {
      notificationService.error(t('notify.addHabitError'));
    }
  }, [execute, t]);

  const deleteHabit = useCallback(async (habitId) => {
    try {
      await execute(() => api.deleteHabit(habitId));
      setHabits((prevHabits) => prevHabits.filter((habit) => habit._id !== habitId));
      notificationService.success(t('notify.deleteHabitSuccess'));
    } catch {
      notificationService.error(t('notify.deleteHabitError'));
    }
  }, [execute, t]);

  const updateHabit = useCallback(async (habitId, habitData) => {
    try {
      const updatedHabit = await execute(() => api.updateHabit(habitId, habitData));
      if (updatedHabit) {
        setHabits((prevHabits) =>
          prevHabits.map((habit) => (habit._id === habitId ? mergeHabit(habit, updatedHabit) : habit))
        );
        notificationService.success(t('notify.updateHabitSuccess'));
      }
    } catch {
      notificationService.error(t('notify.updateHabitError'));
    }
  }, [execute, t]);

  const checkHabit = useCallback(async (habitId) => {
    try {
      const updatedHabit = await execute(() => api.checkHabit(habitId));
      if (updatedHabit) {
        setHabits((prevHabits) =>
          prevHabits.map((habit) => (habit._id === habitId ? mergeHabit(habit, updatedHabit) : habit))
        );
        notificationService.success(t('notify.checkHabitSuccess'));
      }
    } catch {
      notificationService.error(t('notify.checkHabitError'));
    }
  }, [execute, t]);

  const value = {
    habits,
    fetchHabits,
    addHabit,
    deleteHabit,
    updateHabit,
    checkHabit,
    isLoading,
    error,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
};
