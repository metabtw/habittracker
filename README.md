# 🎯 Habit Tracker - Alışkanlık Takip Uygulaması

Modern ve kullanıcı dostu bir alışkanlık takip uygulaması. Günlük rutinlerinizi takip edin, ilerlemenizi görselleştirin ve hedeflerinize ulaşın.

## ✨ Özellikler

- **📊 Dashboard**: Günlük alışkanlık özetinizi görün
- **📋 Alışkanlık Yönetimi**: Alışkanlıklarınızı ekleyin, düzenleyin ve takip edin
- **📅 Takvim Görünümü**: Aylık ve haftalık ilerlemenizi görselleştirin
- **📈 İstatistikler**: Detaylı performans analizi ve raporlar
- **⚙️ Ayarlar**: Kişiselleştirme seçenekleri
- **🎨 Modern UI**: Responsive ve kullanıcı dostu arayüz
- **💾 Yerel Depolama**: Verileriniz tarayıcınızda güvenle saklanır

## 🚀 Kurulum

Projeyi yerel makinenizde çalıştırmak için:

1. **Depoyu klonlayın:**
   ```bash
   git clone <repository-url>
   cd takip
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   # veya
   yarn install
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   # veya
   yarn dev
   ```

4. **Tarayıcınızda açın:**
   [http://localhost:3000](http://localhost:3000) adresine gidin

## 🛠️ Teknolojiler

- **Framework**: Next.js 14 (App Router)
- **Dil**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Local Storage
- **Icons**: Emoji & SVG
- **Deployment**: Vercel Ready

## 📱 Kullanım

### Alışkanlık Ekleme
1. Ana sayfada veya Alışkanlıklar sayfasında "Yeni Alışkanlık" butonuna tıklayın
2. Alışkanlık adını, kategorisini ve ikonunu seçin
3. Sıklık ve hedef sayısını belirleyin
4. "Ekle" butonuna tıklayın

### İlerleme Takibi
- Ana sayfada günlük alışkanlıklarınızı görün
- Tamamladığınız alışkanlıkları işaretleyin
- Streak (ardışık gün) sayınızı takip edin

### İstatistikler
- Haftalık, aylık ve 90 günlük performansınızı görün
- Kategori bazında analiz yapın
- En iyi ve en kötü performans gösteren alışkanlıklarınızı keşfedin

## 🎨 Renk Paleti

Uygulama modern ve sakin bir renk paleti kullanır:
- **Arka Plan**: #27374D (Koyu Mavi)
- **Kartlar**: #526D82 (Orta Mavi)
- **Başlıklar**: #9DB2BF (Açık Mavi)
- **Metin**: #DDE6ED (Açık Gri)

## 📂 Proje Yapısı

```
src/
├── app/                    # Next.js App Router sayfaları
│   ├── calendar/          # Takvim sayfası
│   ├── habits/            # Alışkanlıklar sayfası
│   ├── settings/          # Ayarlar sayfası
│   ├── stats/             # İstatistikler sayfası
│   ├── globals.css        # Global stiller
│   ├── layout.tsx         # Ana layout
│   └── page.tsx           # Ana sayfa (Dashboard)
├── components/            # Yeniden kullanılabilir bileşenler
│   ├── AddHabitModal.tsx  # Alışkanlık ekleme modalı
│   ├── HabitCard.tsx      # Alışkanlık kartı
│   └── Navigation.tsx     # Navigasyon bileşeni
├── hooks/                 # Custom React hooks
│   └── useLocalStorage.ts # Local storage hook
└── types/                 # TypeScript tip tanımları
    └── habit.ts           # Alışkanlık tipleri
```

## 🔧 Geliştirme

### Yeni Özellik Ekleme
1. İlgili bileşeni `src/components/` klasöründe oluşturun
2. Gerekirse yeni tip tanımlarını `src/types/` klasörüne ekleyin
3. Sayfalar için `src/app/` klasöründe yeni route oluşturun

### Stil Değişiklikleri
- Tailwind CSS sınıflarını kullanın
- Global stiller için `src/app/globals.css` dosyasını düzenleyin
- CSS değişkenleri renk paletini yönetir

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

Sorularınız veya önerileriniz için issue açabilirsiniz.

