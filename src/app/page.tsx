'use client';

import { useState } from 'react';
import HabitCard from '@/components/HabitCard';
import AddHabitModal from '@/components/AddHabitModal';
import useLocalStorage from '@/hooks/useLocalStorage';
import { Habit } from '@/types/habit';

// Örnek veri
const sampleHabits: Habit[] = [
  {
    id: '1',
    name: 'Sabah Egzersizi',
    category: 'Sağlık',
    icon: '🏃‍♂️',
    target: 'daily',
    streak: 5,
    completedDays: ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: '20 Sayfa Kitap Oku',
    category: 'Eğitim',
    icon: '📚',
    target: 'daily',
    streak: 3,
    completedDays: ['2024-01-03', '2024-01-04', '2024-01-05'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: '10 Dakika Meditasyon',
    category: 'Sağlık',
    icon: '🧘‍♀️',
    target: 'daily',
    streak: 7,
    completedDays: ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05', '2024-01-06', '2024-01-07'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '4',
    name: '8 Bardak Su İç',
    category: 'Sağlık',
    icon: '💧',
    target: 'daily',
    streak: 6,
    completedDays: ['2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05', '2024-01-06', '2024-01-07'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '5',
    name: 'Günlük Yazma',
    category: 'Kişisel Gelişim',
    icon: '📝',
    target: 'daily',
    streak: 2,
    completedDays: ['2024-01-06', '2024-01-07'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '6',
    name: 'Dil Öğrenme',
    category: 'Eğitim',
    icon: '🌍',
    target: 'daily',
    streak: 4,
    completedDays: ['2024-01-04', '2024-01-05', '2024-01-06', '2024-01-07'],
    createdAt: new Date('2024-01-01'),
  },
];

export default function Dashboard() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', sampleHabits);
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(habit => 
    habit.completedDays.includes(today)
  ).length;

  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  const toggleHabitCompletion = (habitId: string) => {
    setHabits(prevHabits =>
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const isCompletedToday = habit.completedDays.includes(today);
          let newCompletedDays;
          let newStreak = habit.streak;

          if (isCompletedToday) {
            // Remove today from completed days
            newCompletedDays = habit.completedDays.filter(day => day !== today);
            newStreak = Math.max(0, habit.streak - 1);
          } else {
            // Add today to completed days
            newCompletedDays = [...habit.completedDays, today];
            newStreak = habit.streak + 1;
          }

          return {
            ...habit,
            completedDays: newCompletedDays,
            streak: newStreak,
          };
        }
        return habit;
      })
    );
  };

  const addHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDays' | 'streak'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: Date.now().toString(),
      createdAt: new Date(),
      completedDays: [],
      streak: 0,
    };
    
    setHabits(prevHabits => [...prevHabits, newHabit]);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Alışkanlık Takibi</h1>
          <p className="text-white-600 mt-1">Günlük alışkanlıklarınızı takip edin ve ilerlemenizi görün</p>
        </div>
        
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Yeni Alışkanlık</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Bugün Tamamlanan</p>
              <p className="text-2xl font-bold text-green-600">{completedToday}/{totalHabits}</p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Başarı Oranı</p>
              <p className="text-2xl font-bold text-blue-600">%{completionRate}</p>
            </div>
            <div className="text-3xl">📊</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Uzun Streak</p>
              <p className="text-2xl font-bold text-orange-600">
                {Math.max(...habits.map(h => h.streak))} gün
              </p>
            </div>
            <div className="text-3xl">🔥</div>
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white-900">Alışkanlıklarım</h2>
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Aylık
          </button>
          <button
            onClick={() => setViewMode('weekly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'weekly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Haftalık
          </button>
        </div>
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleHabitCompletion(habit.id)}
            isCompletedToday={habit.completedDays.includes(today)}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddHabit={addHabit}
      />
    </div>
  );
}
