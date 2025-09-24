'use client';

import { useState } from 'react';
import { Habit } from '@/types/habit';
import useLocalStorage from '@/hooks/useLocalStorage';

// Same sample data
const sampleHabits: Habit[] = [
  {
    id: '1',
    name: 'Egzersiz',
    category: 'Sağlık',
    icon: '🏃‍♂️',
    target: 'daily',
    streak: 5,
    completedDays: ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-05', '2024-01-12'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Kitap Okuma',
    category: 'Eğitim',
    icon: '📚',
    target: 'daily',
    streak: 3,
    completedDays: ['2024-01-03', '2024-01-04', '2024-01-05', '2024-01-13'],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: 'Meditasyon',
    category: 'Sağlık',
    icon: '🧘‍♀️',
    target: 'daily',
    streak: 7,
    completedDays: ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05', '2024-01-06', '2024-01-07'],
    createdAt: new Date('2024-01-01'),
  },
];

export default function CalendarPage() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', sampleHabits);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const isHabitCompletedOnDate = (habit: Habit, date: Date) => {
    return habit.completedDays.includes(formatDate(date));
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setDate(newDate.getDate() - 7);
      } else {
        newDate.setDate(newDate.getDate() + 7);
      }
      return newDate;
    });
  };

  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  const days = viewMode === 'monthly' ? getDaysInMonth(currentDate) : getWeekDays(currentDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white-900">Alışkanlık Takvimi</h1>
          <p className="text-white-600">Alışkanlıklarınızın aylık/haftalık görünümü</p>
        </div>
        
        {/* View Mode Toggle */}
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

      {/* Navigation */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg border">
        <button
          onClick={() => viewMode === 'monthly' ? navigateMonth('prev') : navigateWeek('prev')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        
        <h2 className="text-xl font-semibold text-gray-900">
          {viewMode === 'monthly' 
            ? `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`
            : `${formatDate(getWeekDays(currentDate)[0])} - ${formatDate(getWeekDays(currentDate)[6])}`
          }
        </h2>
        
        <button
          onClick={() => viewMode === 'monthly' ? navigateMonth('next') : navigateWeek('next')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          →
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg border overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-8 border-b bg-gray-50">
          <div className="p-3 text-sm font-medium text-gray-700 border-r">Alışkanlık</div>
          {dayNames.map((day, index) => (
            <div key={index} className="p-3 text-sm font-medium text-gray-700 text-center border-r last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Habit Rows */}
        {habits.map((habit, habitIndex) => (
          <div key={habit.id} className={`grid grid-cols-8 border-b last:border-b-0 ${habitIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
            {/* Habit Name */}
            <div className="p-3 border-r flex items-center space-x-2">
              <span className="text-lg">{habit.icon}</span>
              <span className="text-sm font-medium text-gray-900">{habit.name}</span>
            </div>
            
            {/* Days */}
            {viewMode === 'monthly' ? (
              // Monthly view - show first 7 days or current week
              getDaysInMonth(currentDate).slice(0, 7).map((day, dayIndex) => (
                <div key={dayIndex} className="p-3 border-r last:border-r-0 text-center">
                  {day && (
                    <div className="relative">
                      <div className="text-xs text-gray-500 mb-1">{day.getDate()}</div>
                      <div
                        className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center ${
                          isHabitCompletedOnDate(habit, day)
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200'
                        }`}
                      >
                        {isHabitCompletedOnDate(habit, day) && '✓'}
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              // Weekly view
              getWeekDays(currentDate).map((day, dayIndex) => (
                <div key={dayIndex} className="p-3 border-r last:border-r-0 text-center">
                  <div className="text-xs text-gray-500 mb-1">{day.getDate()}</div>
                  <div
                    className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center ${
                      isHabitCompletedOnDate(habit, day)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200'
                    }`}
                  >
                    {isHabitCompletedOnDate(habit, day) && '✓'}
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span>Tamamlandı</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
          <span>Tamamlanmadı</span>
        </div>
      </div>

      {/* Monthly Full Calendar View */}
      {viewMode === 'monthly' && (
        <div className="bg-white rounded-lg border p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Aylık Genel Görünüm</h3>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day headers */}
            {dayNames.map((day) => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-700">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {getDaysInMonth(currentDate).map((day, index) => (
              <div
                key={index}
                className={`min-h-[80px] p-2 border border-gray-200 ${
                  day ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                {day && (
                  <>
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      {day.getDate()}
                    </div>
                    <div className="space-y-1">
                      {habits.map((habit) => (
                        <div
                          key={habit.id}
                          className={`w-2 h-2 rounded-full ${
                            isHabitCompletedOnDate(habit, day)
                              ? 'bg-green-500'
                              : 'bg-gray-200'
                          }`}
                          title={habit.name}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}