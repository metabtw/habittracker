'use client';

import { useState } from 'react';
import { Habit } from '@/types/habit';
import useLocalStorage from '@/hooks/useLocalStorage';

// Same sample data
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
export default function StatsPage() {
  const [habits] = useLocalStorage<Habit[]>('habits', sampleHabits);
  const [timeRange, setTimeRange] = useState<'7days' | '30days' | '90days'>('7days');

  const today = new Date().toISOString().split('T')[0];

  // Calculate statistics
  const getStatsForRange = (days: number) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const dateRange = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      dateRange.push(new Date(d).toISOString().split('T')[0]);
    }

    const dailyCompletions = dateRange.map(date => {
      const completedCount = habits.filter(habit => 
        habit.completedDays.includes(date)
      ).length;
      return {
        date,
        completed: completedCount,
        total: habits.length,
        percentage: habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0
      };
    });

    return dailyCompletions;
  };

  const getDaysCount = () => {
    switch (timeRange) {
      case '7days': return 7;
      case '30days': return 30;
      case '90days': return 90;
      default: return 7;
    }
  };

  const stats = getStatsForRange(getDaysCount());
  const averageCompletion = stats.length > 0 
    ? Math.round(stats.reduce((sum, day) => sum + day.percentage, 0) / stats.length)
    : 0;

  // Category breakdown
  const categoryStats = habits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = { count: 0, completed: 0 };
    }
    acc[habit.category].count++;
    if (habit.completedDays.includes(today)) {
      acc[habit.category].completed++;
    }
    return acc;
  }, {} as Record<string, { count: number; completed: number }>);

  // Best and worst performing habits
  const habitPerformance = habits.map(habit => {
    const recentDays = stats.map(s => s.date);
    const completedInRange = recentDays.filter(date => habit.completedDays.includes(date)).length;
    const percentage = recentDays.length > 0 ? Math.round((completedInRange / recentDays.length) * 100) : 0;
    
    return {
      ...habit,
      recentPerformance: percentage
    };
  }).sort((a, b) => b.recentPerformance - a.recentPerformance);

  const bestHabits = habitPerformance.slice(0, 3);
  const worstHabits = habitPerformance.slice(-3).reverse();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white-900">İstatistikler</h1>
          <p className="text-white-600">Alışkanlık performansınızı analiz edin</p>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setTimeRange('7days')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              timeRange === '7days'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            7 Gün
          </button>
          <button
            onClick={() => setTimeRange('30days')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              timeRange === '30days'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            30 Gün
          </button>
          <button
            onClick={() => setTimeRange('90days')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              timeRange === '90days'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            90 Gün
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ortalama Başarı</p>
              <p className="text-2xl font-bold text-blue-600">%{averageCompletion}</p>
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

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Aktif Alışkanlık</p>
              <p className="text-2xl font-bold text-green-600">{habits.length}</p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Bugün Tamamlanan</p>
              <p className="text-2xl font-bold text-purple-600">
                {habits.filter(h => h.completedDays.includes(today)).length}
              </p>
            </div>
            <div className="text-3xl">🎯</div>
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Günlük Başarı Oranı ({getDaysCount()} Gün)
        </h3>
        <div className="space-y-2">
          {stats.slice(-14).map((day, index) => (
            <div key={day.date} className="flex items-center space-x-3">
              <div className="w-16 text-xs text-gray-600">
                {new Date(day.date).toLocaleDateString('tr-TR', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                <div
                  className="bg-green-500 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${day.percentage}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-700">
                  {day.completed}/{day.total}
                </span>
              </div>
              <div className="w-12 text-xs text-gray-600 text-right">
                %{day.percentage}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Kategori Bazında Performans</h3>
        <div className="space-y-4">
          {Object.entries(categoryStats).map(([category, data]) => {
            const percentage = data.count > 0 ? Math.round((data.completed / data.count) * 100) : 0;
            return (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">{category}</span>
                  <span className="text-sm text-gray-600">({data.count} alışkanlık)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-12 text-right">
                    %{percentage}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Best and Worst Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Best Performers */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">🏆</span>
            En İyi Performans
          </h3>
          <div className="space-y-3">
            {bestHabits.map((habit, index) => (
              <div key={habit.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{habit.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{habit.name}</div>
                    <div className="text-sm text-gray-600">{habit.streak} gün streak</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">%{habit.recentPerformance}</div>
                  <div className="text-xs text-gray-500">son {getDaysCount()} gün</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Worst Performers */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">📈</span>
            Gelişim Alanları
          </h3>
          <div className="space-y-3">
            {worstHabits.map((habit, index) => (
              <div key={habit.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{habit.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{habit.name}</div>
                    <div className="text-sm text-gray-600">{habit.streak} gün streak</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-orange-600">%{habit.recentPerformance}</div>
                  <div className="text-xs text-gray-500">son {getDaysCount()} gün</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Streak Leaderboard */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Streak Sıralaması</h3>
        <div className="space-y-2">
          {habits
            .sort((a, b) => b.streak - a.streak)
            .map((habit, index) => (
              <div key={habit.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="text-lg">{habit.icon}</span>
                  <span className="font-medium text-gray-900">{habit.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500">🔥</span>
                  <span className="font-bold text-gray-900">{habit.streak} gün</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}