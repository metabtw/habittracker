'use client';

import { Habit } from '@/types/habit';

interface HabitCardProps {
  habit: Habit;
  onToggle: () => void;
  isCompletedToday: boolean;
  viewMode?: 'monthly' | 'weekly';
}

const HabitCard = ({ habit, onToggle, isCompletedToday, viewMode = 'weekly' }: HabitCardProps) => {
  const getProgressPercentage = () => {
    // Calculate progress based on view mode
    const days = viewMode === 'monthly' ? 30 : 7;
    const lastDays = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      lastDays.push(date.toISOString().split('T')[0]);
    }
    
    const completedInLastDays = lastDays.filter(day => 
      habit.completedDays.includes(day)
    ).length;
    
    return Math.round((completedInLastDays / days) * 100);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Sağlık': 'bg-green-100 text-green-800',
      'Eğitim': 'bg-blue-100 text-blue-800',
      'Spor': 'bg-red-100 text-red-800',
      'Kişisel Gelişim': 'bg-purple-100 text-purple-800',
      'İş': 'bg-gray-100 text-gray-800',
      'Sosyal': 'bg-pink-100 text-pink-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const progressPercentage = getProgressPercentage();

  return (
    <div className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{habit.icon}</div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{habit.name}</h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(habit.category)}`}>
              {habit.category}
            </span>
          </div>
        </div>
        
        <button
          onClick={onToggle}
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompletedToday
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {isCompletedToday && '✓'}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Son {viewMode === 'monthly' ? '30' : '7'} gün</span>
          <span>%{progressPercentage}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-1">
          <span className="text-orange-500">🔥</span>
          <span className="text-sm font-medium text-gray-700">
            {habit.streak} gün streak
          </span>
        </div>
        
        <div className="text-sm text-gray-500">
          {habit.target === 'daily' ? 'Günlük' : 'Haftalık'}
        </div>
      </div>

      {/* Mini Calendar */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between">
          {(() => {
            const days = viewMode === 'monthly' ? 30 : 7;
            const lastDays = [];
            const today = new Date();
            
            // For monthly view, show only last 7 days but calculate from 30
            const displayDays = viewMode === 'monthly' ? 7 : 7;
            
            for (let i = displayDays - 1; i >= 0; i--) {
              const date = new Date(today);
              date.setDate(date.getDate() - i);
              const dateStr = date.toISOString().split('T')[0];
              const isCompleted = habit.completedDays.includes(dateStr);
              const isToday = i === 0;
              
              lastDays.push(
                <div
                  key={dateStr}
                  className={`w-6 h-6 rounded text-xs flex items-center justify-center font-medium ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : isToday
                      ? 'bg-gray-200 text-gray-600 border-2 border-gray-400'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {date.getDate()}
                </div>
              );
            }
            
            return lastDays;
          })()}
        </div>
      </div>
    </div>
  );
};

export default HabitCard;