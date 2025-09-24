'use client';

import { useState } from 'react';
import { Habit, Category } from '@/types/habit';

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDays' | 'streak'>) => void;
}

const categories: Category[] = ['Sağlık', 'Eğitim', 'Spor', 'Kişisel Gelişim', 'İş', 'Sosyal', 'Diğer'];

const icons = [
  '🏃‍♂️', '📚', '🧘‍♀️', '💧', '📝', '🌍', '🎯', '💪', '🎨', '🎵',
  '🍎', '🚴‍♂️', '🏊‍♂️', '🧠', '💼', '📱', '🌱', '☕', '🎮', '📺',
  '🛏️', '🌅', '🌙', '⏰', '📊', '💰', '🎪', '🎭', '🎬', '📷'
];

const AddHabitModal = ({ isOpen, onClose, onAddHabit }: AddHabitModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Sağlık' as Category,
    icon: '🎯',
    target: 'daily' as 'daily' | 'weekly' | 'custom',
    description: '',
    targetCount: 1
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Alışkanlık adı gereklidir';
    }
    
    if (formData.name.trim().length < 2) {
      newErrors.name = 'Alışkanlık adı en az 2 karakter olmalıdır';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create habit object
    const newHabit = {
      name: formData.name.trim(),
      category: formData.category,
      icon: formData.icon,
      target: formData.target,
      description: formData.description.trim() || undefined,
      targetCount: formData.target === 'custom' ? formData.targetCount : undefined
    };

    onAddHabit(newHabit);
    
    // Reset form
    setFormData({
      name: '',
      category: 'Sağlık',
      icon: '🎯',
      target: 'daily',
      description: '',
      targetCount: 1
    });
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      category: 'Sağlık',
      icon: '🎯',
      target: 'daily',
      description: '',
      targetCount: 1
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black-500 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Yeni Alışkanlık Ekle</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Habit Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
              Alışkanlık Adı *
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className={`w-full px-3 py-2 border text-black rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Örn: Günde 30 dakika yürüyüş"
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-black mb-2">
              Kategori
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as Category }))}
              className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Icon Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              İkon Seç
            </label>
            <div className="grid grid-cols-6 gap-2 max-h-32 overflow-y-auto border border-gray-200 rounded-lg p-2">
              {icons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, icon }))}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-colors ${
                    formData.icon === icon
                      ? 'bg-green-100 border-2 border-green-500'
                      : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Target Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sıklık
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="target"
                  value="daily"
                  checked={formData.target === 'daily'}
                  onChange={(e) => setFormData(prev => ({ ...prev, target: e.target.value as 'daily' | 'weekly' | 'custom' }))}
                  className="mr-2 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">Her gün</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="target"
                  value="weekly"
                  checked={formData.target === 'weekly'}
                  onChange={(e) => setFormData(prev => ({ ...prev, target: e.target.value as 'daily' | 'weekly' | 'custom' }))}
                  className="mr-2 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">Haftalık</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="target"
                  value="custom"
                  checked={formData.target === 'custom'}
                  onChange={(e) => setFormData(prev => ({ ...prev, target: e.target.value as 'daily' | 'weekly' | 'custom' }))}
                  className="mr-2 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">Özel</span>
              </label>
            </div>
          </div>

          {/* Custom Target Count */}
          {formData.target === 'custom' && (
            <div>
              <label htmlFor="targetCount" className="block text-sm font-medium text-gray-700 mb-2">
                Haftalık Hedef Sayısı
              </label>
              <input
                type="number"
                id="targetCount"
                min="1"
                max="7"
                value={formData.targetCount}
                onChange={(e) => setFormData(prev => ({ ...prev, targetCount: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          )}

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Açıklama (İsteğe bağlı)
            </label>
            <textarea
              id="description"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Bu alışkanlık hakkında notlar..."
            />
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Alışkanlık Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHabitModal;