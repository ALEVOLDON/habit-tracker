import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HabitItem } from './HabitItem';
import { LanguageProvider } from '../context/LanguageContext';

vi.mock('../context/HabitContext', () => ({
  useHabits: () => ({
    deleteHabit: vi.fn(),
    checkHabit: vi.fn(),
    updateHabit: vi.fn(),
    isLoading: false,
  }),
}));

const renderWithLang = (ui) => render(<LanguageProvider>{ui}</LanguageProvider>);

describe('HabitItem', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders habit in English by default', () => {
    const today = new Date().toISOString().split('T')[0];
    const habit = {
      _id: '1',
      title: 'Drink water',
      frequency: 'daily',
      categoryId: { _id: 'cat1', name: 'Health', color: '#4CAF50' },
      progress: [today],
      stats: { percentage: 80, streak: 5 },
    };

    renderWithLang(<HabitItem habit={habit} />);

    expect(screen.getByText('Drink water')).toBeInTheDocument();
    expect(screen.getByText(/Health/)).toBeInTheDocument();
    expect(screen.getByText(/Progress 80%/)).toBeInTheDocument();
    expect(screen.getByText(/Streak 5/)).toBeInTheDocument();
    expect(screen.getByText('Done today')).toBeInTheDocument();
  });

  it('renders habit in Russian when saved language is ru', () => {
    localStorage.setItem('habit-tracker-lang', 'ru');
    const today = new Date().toISOString().split('T')[0];
    const habit = {
      _id: '2',
      title: 'Пить воду',
      frequency: 'daily',
      categoryId: { _id: 'cat1', name: 'Здоровье', color: '#4CAF50' },
      progress: [today],
      stats: { percentage: 80, streak: 5 },
    };

    renderWithLang(<HabitItem habit={habit} />);

    expect(screen.getByText('Пить воду')).toBeInTheDocument();
    expect(screen.getByText(/Здоровье/)).toBeInTheDocument();
    expect(screen.getByText(/Прогресс 80%/)).toBeInTheDocument();
    expect(screen.getByText(/Стрик 5/)).toBeInTheDocument();
    expect(screen.getByText('Выполнено сегодня')).toBeInTheDocument();
  });
});
