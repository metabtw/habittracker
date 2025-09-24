'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminder: true,
    reminderTime: '09:00',
    weeklyReport: true,
    theme: 'light',
    language: 'tr',
    autoBackup: true,
    streakGoal: 30,
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const exportData = () => {
    // Simulate data export
    const data = {
      habits: [],
      settings: settings,
      exportDate: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'habit-tracker-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearAllData = () => {
    if (confirm('Tüm verileriniz silinecek. Bu işlem geri alınamaz. Devam etmek istiyor musunuz?')) {
      // Simulate data clearing
      alert('Veriler temizlendi!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white-900">Ayarlar</h1>
        <p className="text-white-600">Uygulama tercihlerinizi yönetin</p>
      </div>

      {/* Notification Settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bildirimler</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Bildirimleri Etkinleştir</label>
              <p className="text-sm text-gray-600">Alışkanlık hatırlatmaları ve güncellemeler</p>
            </div>
            <button
              onClick={() => handleSettingChange('notifications', !settings.notifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.notifications ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Günlük Hatırlatma</label>
              <p className="text-sm text-gray-600">Her gün alışkanlıklarınızı hatırlat</p>
            </div>
            <button
              onClick={() => handleSettingChange('dailyReminder', !settings.dailyReminder)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.dailyReminder ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.dailyReminder ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Hatırlatma Saati</label>
              <p className="text-sm text-gray-600">Günlük hatırlatma zamanı</p>
            </div>
            <input
              type="time"
              value={settings.reminderTime}
              onChange={(e) => handleSettingChange('reminderTime', e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Haftalık Rapor</label>
              <p className="text-sm text-gray-600">Haftalık ilerleme raporu gönder</p>
            </div>
            <button
              onClick={() => handleSettingChange('weeklyReport', !settings.weeklyReport)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.weeklyReport ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.weeklyReport ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Appearance Settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Görünüm</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Tema</label>
              <p className="text-sm text-gray-600">Uygulama temasını seçin</p>
            </div>
            <select
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="light">Açık</option>
              <option value="dark">Koyu</option>
              <option value="auto">Otomatik</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Dil</label>
              <p className="text-sm text-gray-600">Uygulama dilini seçin</p>
            </div>
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="tr">Türkçe</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
      </div>

      {/* Goals Settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hedefler</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Streak Hedefi</label>
              <p className="text-sm text-gray-600">Ulaşmak istediğiniz streak gün sayısı</p>
            </div>
            <input
              type="number"
              min="1"
              max="365"
              value={settings.streakGoal}
              onChange={(e) => handleSettingChange('streakGoal', parseInt(e.target.value))}
              className="w-20 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Veri Yönetimi</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-gray-900">Otomatik Yedekleme</label>
              <p className="text-sm text-gray-600">Verilerinizi otomatik olarak yedekle</p>
            </div>
            <button
              onClick={() => handleSettingChange('autoBackup', !settings.autoBackup)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.autoBackup ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.autoBackup ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={exportData}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              📥 Verileri Dışa Aktar
            </button>
            <button className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              📤 Verileri İçe Aktar
            </button>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={clearAllData}
              className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              🗑️ Tüm Verileri Temizle
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Bu işlem geri alınamaz. Tüm alışkanlıklarınız ve verileriniz silinecek.
            </p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hakkında</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>Uygulama:</strong> Habit Tracker</p>
          <p><strong>Versiyon:</strong> 1.0.0</p>
          <p><strong>Geliştirici:</strong> Habit Tracker Team</p>
          <p><strong>Son Güncelleme:</strong> {new Date().toLocaleDateString('tr-TR')}</p>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Gizlilik Politikası
            </button>
            <span className="text-gray-300">•</span>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Kullanım Şartları
            </button>
            <span className="text-gray-300">•</span>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Destek
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          Ayarları Kaydet
        </button>
      </div>
    </div>
  );
}