export interface Habit {
  id: string;
  name: string;
  category: string;
  icon: string;
  target: 'daily' | 'weekly' | 'custom';
  streak: number;
  completedDays: string[]; // ISO date strings
  createdAt: Date;
  description?: string;
  targetCount?: number; // for custom targets like "3 times per week"
}

export interface HabitStats {
  totalHabits: number;
  completedToday: number;
  completionRate: number;
  longestStreak: number;
  weeklyProgress: number;
}

export type ViewMode = 'monthly' | 'weekly';

export type Category = 'Sağlık' | 'Eğitim' | 'Spor' | 'Kişisel Gelişim' | 'İş' | 'Sosyal' | 'Diğer';