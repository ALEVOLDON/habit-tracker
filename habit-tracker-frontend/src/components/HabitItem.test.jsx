import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HabitItem } from './HabitItem';

vi.mock('../context/HabitContext', () => ({
  useHabits: () => ({
    deleteHabit: vi.fn(),
    checkHabit: vi.fn(),
    updateHabit: vi.fn(),
    isLoading: false,
  }),
}));

describe('HabitItem', () => {
  it('renders habit title, category, stats, and completion badge', () => {
    const today = new Date().toISOString().split('T')[0];
    const habit = {
      _id: '1',
      title: 'Пить воду',
      frequency: 'daily',
      categoryId: { _id: 'cat1', name: 'Здоровье', color: '#4CAF50' },
      progress: [today],
      stats: { percentage: 80, streak: 5 },
    };

    render(<HabitItem habit={habit} />);

    expect(screen.getByText('Пить воду')).toBeInTheDocument();
    expect(screen.getByText(/Здоровье/)).toBeInTheDocument();
    expect(screen.getByText(/Прогресс 80%/)).toBeInTheDocument();
    expect(screen.getByText(/Стрик 5/)).toBeInTheDocument();
    expect(screen.getByText('Выполнено сегодня')).toBeInTheDocument();
  });
});
