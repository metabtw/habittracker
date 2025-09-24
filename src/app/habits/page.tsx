'use client';

import { useState } from 'react';
import { Habit } from '@/types/habit';
import HabitCard from '@/components/HabitCard';
import AddHabitModal from '@/components/AddHabitModal';
import useLocalStorage from '@/hooks/useLocalStorage';

// Same sample data as dashboard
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

export default function HabitsPage() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', sampleHabits);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'streak' | 'category'>('name');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const categories = ['all', ...Array.from(new Set(habits.map(h => h.category)))];

  const filteredAndSortedHabits = habits
    .filter(habit => filterCategory === 'all' || habit.category === filterCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'streak':
          return b.streak - a.streak;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const toggleHabitCompletion = (habitId: string) => {
    setHabits(prevHabits =>
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const isCompletedToday = habit.completedDays.includes(today);
          let newCompletedDays;
          let newStreak = habit.streak;

          if (isCompletedToday) {
            newCompletedDays = habit.completedDays.filter(day => day !== today);
            newStreak = Math.max(0, habit.streak - 1);
          } else {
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

  const addHabit = (newHabit: Omit<Habit, 'id' | 'streak' | 'completedDays' | 'createdAt'>) => {
    const habit: Habit = {
      ...newHabit,
      id: Date.now().toString(),
      streak: 0,
      completedDays: [],
      createdAt: new Date(),
    };
    setHabits(prev => [...prev, habit]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white-900">Alışkanlıklarım</h1>
          <p className="text-white-600">Tüm alışkanlıklarınızı görüntüleyin ve yönetin</p>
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

      {/* Filters and Sort */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'Tüm Kategoriler' : category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Sırala</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'streak' | 'category')}
            className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="name">İsme Göre</option>
            <option value="streak">Streak'e Göre</option>
            <option value="category">Kategoriye Göre</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border text-center">
          <div className="text-2xl font-bold text-gray-900">{habits.length}</div>
          <div className="text-sm text-gray-600">Toplam Alışkanlık</div>
        </div>
        <div className="bg-white p-4 rounded-lg border text-center">
          <div className="text-2xl font-bold text-green-600">
            {habits.filter(h => h.completedDays.includes(today)).length}
          </div>
          <div className="text-sm text-gray-600">Bugün Tamamlanan</div>
        </div>
        <div className="bg-white p-4 rounded-lg border text-center">
          <div className="text-2xl font-bold text-orange-600">
            {Math.max(...habits.map(h => h.streak), 0)}
          </div>
          <div className="text-sm text-gray-600">En Uzun Streak</div>
        </div>
        <div className="bg-white p-4 rounded-lg border text-center">
          <div className="text-2xl font-bold text-blue-600">
            {Math.round((habits.filter(h => h.completedDays.includes(today)).length / habits.length) * 100) || 0}%
          </div>
          <div className="text-sm text-gray-600">Bugünkü Başarı</div>
        </div>
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedHabits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleHabitCompletion(habit.id)}
            isCompletedToday={habit.completedDays.includes(today)}
          />
        ))}
      </div>

      {filteredAndSortedHabits.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Alışkanlık bulunamadı</h3>
          <p className="text-gray-600 mb-4">Seçilen filtrelere uygun alışkanlık bulunmuyor.</p>
          <button
            onClick={() => setFilterCategory('all')}
            className="text-green-600 hover:text-green-700 font-medium"
          >
            Tüm alışkanlıkları göster
          </button>
        </div>
      )}

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddHabit={addHabit}
      />
    </div>
  );
}